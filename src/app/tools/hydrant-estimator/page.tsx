"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { jsPDF } from "jspdf";
import Link from "next/link";
import {
  Upload,
  Cpu,
  Droplets,
  Undo2,
  Trash2,
  Printer,
  Download,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  FileDown,
  Gauge,
  Sparkles,
  Plus,
  Phone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolModal from "@/components/ToolModal";
import RelatedResources from "@/components/RelatedResources";

type ToolMode = "tank" | "pump" | "pipe";
type Point = [number, number];

interface BoqItemDef {
  key: string;
  desc: string;
  unit: string;
  rate: number;
}

interface PipeBranch {
  pts: Point[];
  segsM: number[];
}

interface HydrantPost {
  branchIdx: number;
  pt: Point;
  distM: number;
  isEnd: boolean;
}

function distPt(a: Point, b: Point): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

function distToSegment(p: Point, a: Point, b: Point): { dist: number; proj: Point; t: number } {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return { dist: distPt(p, a), proj: a, t: 0 };
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / lenSq));
  const proj: Point = [a[0] + t * dx, a[1] + t * dy];
  return { dist: distPt(p, proj), proj, t };
}

const STEPS = [
  { id: 1, label: "Project & Type" },
  { id: 2, label: "Tank & Pump" },
  { id: 3, label: "Pipe Route" },
  { id: 4, label: "Hydraulics" },
  { id: 5, label: "Complete Quote" },
];

type OccupancyKey =
  | "office"
  | "school"
  | "residential"
  | "hotel"
  | "healthcare"
  | "commercial"
  | "factory"
  | "warehouse";

const OCCUPANCY_PROFILES: Record<
  OccupancyKey,
  {
    label: string;
    spacingM: number;
    flowLpm: number;
    defaultStandby: boolean;
    summary: string;
  }
> = {
  office: {
    label: "Office",
    spacingM: 45,
    flowLpm: 1800,
    defaultStandby: false,
    summary: "Broad low-hazard reference preset (45m spacing, 1800 LPM)",
  },
  school: {
    label: "School / Educational Building",
    spacingM: 45,
    flowLpm: 1800,
    defaultStandby: false,
    summary: "Broad low-hazard reference preset (45m spacing, 1800 LPM)",
  },
  residential: {
    label: "Residential Building",
    spacingM: 45,
    flowLpm: 1800,
    defaultStandby: false,
    summary: "Broad low-hazard reference preset (45m spacing, 1800 LPM)",
  },
  hotel: {
    label: "Hotel / Hospitality",
    spacingM: 30,
    flowLpm: 1800,
    defaultStandby: false,
    summary: "Broad enhanced-coverage reference preset (30m spacing, 1800 LPM)",
  },
  healthcare: {
    label: "Hospital / Healthcare",
    spacingM: 30,
    flowLpm: 1800,
    defaultStandby: false,
    summary: "Broad enhanced-coverage reference preset (30m spacing, 1800 LPM)",
  },
  commercial: {
    label: "Commercial / Shopping Mall",
    spacingM: 30,
    flowLpm: 1800,
    defaultStandby: false,
    summary: "Broad enhanced-coverage reference preset (30m spacing, 1800 LPM)",
  },
  factory: {
    label: "Factory / Industrial",
    spacingM: 30,
    flowLpm: 2280,
    defaultStandby: true,
    summary: "Broad high-hazard reference preset (30m spacing, 2280 LPM + standby pump)",
  },
  warehouse: {
    label: "Warehouse / Storage",
    spacingM: 30,
    flowLpm: 2280,
    defaultStandby: true,
    summary: "High-hazard industrial (30m hydrant spacing, 2280 LPM + Standby Pump)",
  },
};

const HEIGHT_PRESETS = [
  { id: "standard", label: "Standard Ceiling (~4 m)", elevationM: 4 },
  { id: "highbay", label: "High-Bay / Tall Hall (~8 m)", elevationM: 8 },
  { id: "tall", label: "Mezzanine / Tall Industrial (~12 m)", elevationM: 12 },
] as const;

const DISCLAIMER_TEXT =
  "Preliminary single-floor top-view estimate only. IS 3844 / IS 13039 are Indian standards used as reference inputs, not Nepal code approval or proof of NBC 107 / NFPA compliance. Civil works, tank construction, and electrical supply are excluded. Final scope and design require site survey and competent engineer/local authority review.";

function fmtNpr(n: number): string {
  return Math.round(n).toLocaleString("en-IN");
}

async function loadLogoDataUrl(): Promise<string | null> {
  try {
    const res = await fetch("/logo.png");
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result || ""));
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

function estimatePixelsPerMeter(branches: PipeBranch[]): number {
  const scales: number[] = [];

  branches.forEach((branch) => {
    branch.segsM.forEach((distanceM, index) => {
      const start = branch.pts[index];
      const end = branch.pts[index + 1];
      if (!start || !end || distanceM <= 0) return;
      const scale = distPt(start, end) / distanceM;
      if (Number.isFinite(scale) && scale > 0) scales.push(scale);
    });
  });

  if (scales.length === 0) return 0;
  scales.sort((a, b) => a - b);
  const middle = Math.floor(scales.length / 2);
  return scales.length % 2 === 0
    ? (scales[middle - 1] + scales[middle]) / 2
    : scales[middle];
}

function getBranchPointAtDistance(
  branch: PipeBranch,
  branchIdx: number,
  pathDistanceM: number,
  pixelsPerMeter: number
): HydrantPost | null {
  const segmentCount = Math.min(branch.segsM.length, branch.pts.length - 1);
  let drawnDistanceM = 0;
  let routeDistanceM = 0;

  for (let segmentIdx = 0; segmentIdx < segmentCount; segmentIdx++) {
    const start = branch.pts[segmentIdx];
    const end = branch.pts[segmentIdx + 1];
    const segmentLengthM = branch.segsM[segmentIdx];
    if (!start || !end || segmentLengthM <= 0) continue;

    const segmentDrawnM = distPt(start, end) / pixelsPerMeter;
    if (pathDistanceM <= drawnDistanceM + segmentDrawnM || segmentIdx === segmentCount - 1) {
      const t = segmentDrawnM > 0
        ? Math.max(0, Math.min(1, (pathDistanceM - drawnDistanceM) / segmentDrawnM))
        : 0;
      return {
        branchIdx,
        pt: [
          start[0] + (end[0] - start[0]) * t,
          start[1] + (end[1] - start[1]) * t,
        ],
        distM: Math.round((routeDistanceM + segmentLengthM * t) * 10) / 10,
        isEnd: segmentIdx === segmentCount - 1 && t >= 1 - 1e-6,
      };
    }

    drawnDistanceM += segmentDrawnM;
    routeDistanceM += segmentLengthM;
  }

  return null;
}

function distributeHydrantPosts(
  branches: PipeBranch[],
  hydrantSpacingM: number,
  pixelsPerMeter: number,
  pumpPos: Point | null
): HydrantPost[] {
  if (pixelsPerMeter <= 0 || hydrantSpacingM <= 0) return [];

  const coverageRadiusM = hydrantSpacingM / 2;
  const sampleStepM = Math.max(1, Math.min(3, coverageRadiusM / 15));
  const branchLengthsM: number[] = [];

  branches.forEach((branch, branchIdx) => {
    const segmentCount = Math.min(branch.segsM.length, branch.pts.length - 1);
    let pathDistanceM = 0;
    for (let segmentIdx = 0; segmentIdx < segmentCount; segmentIdx++) {
      const start = branch.pts[segmentIdx];
      const end = branch.pts[segmentIdx + 1];
      if (!start || !end || branch.segsM[segmentIdx] <= 0) continue;
      pathDistanceM += distPt(start, end) / pixelsPerMeter;
    }
    branchLengthsM[branchIdx] = pathDistanceM;
  });

  const coverageRadiusPx = coverageRadiusM * pixelsPerMeter;
  const coverageRadiusSq = coverageRadiusPx * coverageRadiusPx;
  const minimumCenterDistanceSq = (coverageRadiusPx * 2) ** 2;
  const selected: HydrantPost[] = [];
  const coverageCenters = () => [
    ...(pumpPos ? [pumpPos] : []),
    ...selected.map((post) => post.pt),
  ];

  const overlapsSelected = (point: Point) =>
    coverageCenters().some((center) => {
      const dx = center[0] - point[0];
      const dy = center[1] - point[1];
      return dx * dx + dy * dy < minimumCenterDistanceSq - 1e-6;
    });

  const findUncoveredGaps = () => {
    const gaps: {
      branchIdx: number;
      segmentIdx: number;
      startT: number;
      endT: number;
      pathStartM: number;
      segmentLengthM: number;
    }[] = [];

    branches.forEach((branch, branchIdx) => {
      let pathStartM = 0;
      const segmentCount = Math.min(branch.segsM.length, branch.pts.length - 1);

      for (let segmentIdx = 0; segmentIdx < segmentCount; segmentIdx++) {
        const start = branch.pts[segmentIdx];
        const end = branch.pts[segmentIdx + 1];
        if (!start || !end || branch.segsM[segmentIdx] <= 0) continue;

        const dx = end[0] - start[0];
        const dy = end[1] - start[1];
        const lengthPx = Math.hypot(dx, dy);
        const segmentLengthM = lengthPx / pixelsPerMeter;
        if (lengthPx <= 0 || segmentLengthM <= 0) continue;

        const intervals: { start: number; end: number }[] = [];
        coverageCenters().forEach((center) => {
          const centerDx = center[0] - start[0];
          const centerDy = center[1] - start[1];
          const centerT = (centerDx * dx + centerDy * dy) / (lengthPx * lengthPx);
          const closestX = start[0] + dx * centerT;
          const closestY = start[1] + dy * centerT;
          const offsetX = center[0] - closestX;
          const offsetY = center[1] - closestY;
          const perpendicularDistanceSq = offsetX * offsetX + offsetY * offsetY;
          if (perpendicularDistanceSq > coverageRadiusSq) return;

          const halfWidthT =
            Math.sqrt(Math.max(0, coverageRadiusSq - perpendicularDistanceSq)) / lengthPx;
          const rawStartT = centerT - halfWidthT;
          const rawEndT = centerT + halfWidthT;
          if (rawEndT < 0 || rawStartT > 1) return;
          intervals.push({
            start: Math.max(0, rawStartT),
            end: Math.min(1, rawEndT),
          });
        });

        intervals.sort((a, b) => a.start - b.start);
        let coveredUntilT = 0;
        intervals.forEach((interval) => {
          if (interval.start > coveredUntilT + 1e-8) {
            gaps.push({
              branchIdx,
              segmentIdx,
              startT: coveredUntilT,
              endT: interval.start,
              pathStartM,
              segmentLengthM,
            });
          }
          coveredUntilT = Math.max(coveredUntilT, interval.end);
        });
        if (coveredUntilT < 1 - 1e-8) {
          gaps.push({
            branchIdx,
            segmentIdx,
            startT: coveredUntilT,
            endT: 1,
            pathStartM,
            segmentLengthM,
          });
        }

        pathStartM += segmentLengthM;
      }
    });

    return gaps;
  };

  branches.forEach((branch, branchIdx) => {
    const branchLengthM = branchLengthsM[branchIdx] || 0;
    if (branchLengthM <= 0) return;

    if (branchIdx === 0 && pumpPos && distPt(branch.pts[0], pumpPos) < 1e-6) {
      for (
        let distanceFromPumpM = hydrantSpacingM;
        distanceFromPumpM <= branchLengthM + 1e-6;
        distanceFromPumpM += hydrantSpacingM
      ) {
        const post = getBranchPointAtDistance(
          branch,
          branchIdx,
          distanceFromPumpM,
          pixelsPerMeter
        );
        if (post && !overlapsSelected(post.pt)) selected.push(post);
      }
      return;
    }

    const postCount = Math.max(1, Math.ceil(branchLengthM / hydrantSpacingM));
    const endOffsetM =
      (branchLengthM - (postCount - 1) * hydrantSpacingM) / 2;
    for (let postIdx = 0; postIdx < postCount; postIdx++) {
      const distanceFromEndM = endOffsetM + postIdx * hydrantSpacingM;
      const post = getBranchPointAtDistance(
        branch,
        branchIdx,
        branchLengthM - distanceFromEndM,
        pixelsPerMeter
      );
      if (!post) continue;
      if (!overlapsSelected(post.pt)) selected.push(post);
    }
  });

  while (true) {
    const gaps = findUncoveredGaps();
    if (gaps.length === 0) break;
    gaps.sort((a, b) => (b.endT - b.startT) * b.segmentLengthM - (a.endT - a.startT) * a.segmentLengthM);
    const gap = gaps[0];
    const segmentLengthPx = gap.segmentLengthM * pixelsPerMeter;
    const radiusT = coverageRadiusPx / segmentLengthPx;
    const gapLengthM = (gap.endT - gap.startT) * gap.segmentLengthM;
    const targetEndT =
      gap.startT + Math.min(gapLengthM, coverageRadiusM * 2) / gap.segmentLengthM;
    const minCenterT = Math.max(0, targetEndT - radiusT);
    const maxCenterT = Math.min(1, gap.startT + radiusT);
    const middleT = (minCenterT + maxCenterT) / 2;
    const candidateTs = [minCenterT, maxCenterT, middleT];
    const candidateStepT = Math.min(1, sampleStepM / gap.segmentLengthM);
    for (let t = minCenterT + candidateStepT; t < maxCenterT; t += candidateStepT) {
      candidateTs.push(t);
    }
    candidateTs.sort((a, b) => Math.abs(a - middleT) - Math.abs(b - middleT));

    const branch = branches[gap.branchIdx];
    const pathDistanceTo = (t: number) => gap.pathStartM + gap.segmentLengthM * t;
    let nextPost: HydrantPost | null = null;
    for (const t of candidateTs) {
      const candidate = getBranchPointAtDistance(
        branch,
        gap.branchIdx,
        pathDistanceTo(t),
        pixelsPerMeter
      );
      if (candidate && !overlapsSelected(candidate.pt)) {
        nextPost = candidate;
        break;
      }
    }

    if (!nextPost) {
      nextPost = getBranchPointAtDistance(
        branch,
        gap.branchIdx,
        pathDistanceTo(middleT),
        pixelsPerMeter
      );
    }
    if (!nextPost) break;
    if (selected.some((post) => distPt(post.pt, nextPost.pt) < 1e-6)) break;
    selected.push(nextPost);
  }

  return selected.sort((a, b) => a.branchIdx - b.branchIdx || a.distM - b.distM);
}

export default function HydrantEstimatorPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);

  const [step, setStep] = useState<number>(1);
  const [planSnapshot, setPlanSnapshot] = useState<string>("");

  // Step 1: Tank & Pump Room (Top View)
  const [tool, setTool] = useState<ToolMode>("tank");
  const [tankPos, setTankPos] = useState<Point | null>(null);
  const [pumpPos, setPumpPos] = useState<Point | null>(null);
  const [tankPumpDistM, setTankPumpDistM] = useState<number>(6);
  const [pendingTankPumpInput, setPendingTankPumpInput] = useState<{
    xPct: number;
    yPct: number;
    valueM: string;
  } | null>(null);
  const [hasImage, setHasImage] = useState(false);

  // Step 3: Pipe Route & Branches (Pump Room -> Main & Any Branch Points)
  const [branches, setBranches] = useState<PipeBranch[]>([]);
  const [activeBranchIdx, setActiveBranchIdx] = useState<number>(0);
  const [branchPickMode, setBranchPickMode] = useState<boolean>(false);
  const [hoverPos, setHoverPos] = useState<Point | null>(null);
  const [pendingCanvasInput, setPendingCanvasInput] = useState<{
    xPct: number;
    yPct: number;
    branchIdx: number;
    valueM: string;
  } | null>(null);
  const [nextStepInputM, setNextStepInputM] = useState<number>(30);

  // Step 3: Plain-English Building & Safety Requirements (auto-assigns technical values)
  const [occupancy, setOccupancy] = useState<OccupancyKey>("hotel");
  const [heightPreset, setHeightPreset] = useState<"standard" | "highbay" | "tall">("standard");
  const [criticalBackup, setCriticalBackup] = useState<boolean>(false);

  // Step 4 (Asked Last): Project Name & Location
  const [projectName, setProjectName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [locationFactor, setLocationFactor] = useState<number>(0);
  const [toolOpen, setToolOpen] = useState(false);
  const closeTool = useCallback(() => setToolOpen(false), []);

  // Step 5: Quote confirmation (default true so Download PDF has zero friction)
  const [reviewed, setReviewed] = useState(true);
  const [stageError, setStageError] = useState<string | null>(null);

  const VAT_PCT = 13;
  const RANGE_PCT = 15;

  const occProfile = OCCUPANCY_PROFILES[occupancy];
  const buildingType = occProfile.label;
  const hydrantSpacingM = occProfile.spacingM;
  const elevationM = HEIGHT_PRESETS.find((h) => h.id === heightPreset)?.elevationM ?? 4;
  const includeStandbyPump = occProfile.defaultStandby || criticalBackup;

  const totalPipeLengthM = useMemo(() => {
    const sum = branches.reduce(
      (acc, b) => acc + b.segsM.reduce((s, d) => s + d, 0),
      0
    );
    return Math.round(sum * 10) / 10;
  }, [branches]);

  const pixelsPerMeter = useMemo(() => estimatePixelsPerMeter(branches), [branches]);
  const branchPosts = useMemo(
    () => distributeHydrantPosts(branches, hydrantSpacingM, pixelsPerMeter, pumpPos),
    [branches, hydrantSpacingM, pixelsPerMeter, pumpPos]
  );
  const cumulativePostDistancesM = branchPosts.map((post) => post.distM);
  const postCount = branchPosts.length;
  const activeBranch = branches[activeBranchIdx];
  const isNewBranchAwaitingEndpoint =
    activeBranchIdx > 0 && activeBranch?.pts.length === 1 && activeBranch.segsM.length === 0;

  // IS 3844 / IS 13039 Single-Floor Hydraulic Demand (Auto-assigned from Occupancy & Height)
  const hydraulics = useMemo(() => {
    const mainFlowLpm = occProfile.flowLpm;
    const jockeyFlowLpm = 180;
    const staticHeadM = elevationM;
    const totalLengthForFriction = totalPipeLengthM + tankPumpDistM + elevationM;
    const frictionLossM = Math.round((totalLengthForFriction / 100) * 6.5 * 10) / 10;
    const residualHeadM = 35; // 3.5 bar minimum residual head at farthest post
    const totalPumpHeadM = Math.ceil(staticHeadM + frictionLossM + residualHeadM);

    const suctionPipe150NbM = Math.max(4, Math.round((tankPumpDistM + 4) * 10) / 10);
    const mainHeader100NbM = Math.round(totalPipeLengthM * 10) / 10;
    const branch80NbM = Math.max(4, postCount * 2.5);
    const hoseReel25NbM = Math.max(6, postCount * 3);

    return {
      mainFlowLpm,
      jockeyFlowLpm,
      staticHeadM,
      frictionLossM,
      residualHeadM,
      totalPumpHeadM,
      suctionPipe150NbM,
      mainHeader100NbM,
      branch80NbM,
      hoseReel25NbM,
    };
  }, [occProfile.flowLpm, elevationM, totalPipeLengthM, tankPumpDistM, postCount]);

  const drawCanvas = useCallback(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const cx = cv.getContext("2d");
    if (!cx) return;

    cx.clearRect(0, 0, cv.width, cv.height);
    cx.fillStyle = "#ffffff";
    cx.fillRect(0, 0, cv.width, cv.height);

    if (bgImgRef.current) {
      const img = bgImgRef.current;
      const k = Math.min(cv.width / img.width, cv.height / img.height);
      cx.drawImage(img, 0, 0, img.width * k, img.height * k);
    } else {
      cx.strokeStyle = "#ede9de";
      cx.lineWidth = 1;
      for (let x = 0; x < cv.width; x += 40) {
        cx.beginPath();
        cx.moveTo(x, 0);
        cx.lineTo(x, cv.height);
        cx.stroke();
      }
      for (let y = 0; y < cv.height; y += 40) {
        cx.beginPath();
        cx.moveTo(0, y);
        cx.lineTo(cv.width, y);
        cx.stroke();
      }
    }

    // Tank -> Pump suction link + distance badge on canvas
    if (tankPos && pumpPos) {
      cx.strokeStyle = "#6B1724";
      cx.lineWidth = 3;
      cx.setLineDash([5, 4]);
      cx.beginPath();
      cx.moveTo(tankPos[0], tankPos[1]);
      cx.lineTo(pumpPos[0], pumpPos[1]);
      cx.stroke();
      cx.setLineDash([]);

      const mx = (tankPos[0] + pumpPos[0]) / 2;
      const my = (tankPos[1] + pumpPos[1]) / 2;
      const distLabel = `${tankPumpDistM}m`;
      cx.font = "bold 11px sans-serif";
      const w = cx.measureText(distLabel).width + 10;
      cx.fillStyle = "rgba(255,255,255,0.95)";
      cx.fillRect(mx - w / 2, my - 9, w, 17);
      cx.strokeStyle = "#6B1724";
      cx.lineWidth = 1.2;
      cx.strokeRect(mx - w / 2, my - 9, w, 17);
      cx.fillStyle = "#6B1724";
      cx.fillText(distLabel, mx - w / 2 + 5, my + 3);
    }

    cx.save();
    cx.fillStyle = "rgba(34,197,94,0.08)";
    cx.strokeStyle = "rgba(22,163,74,0.35)";
    cx.lineWidth = 1.5;
    if (pumpPos && pixelsPerMeter > 0) {
      cx.beginPath();
      cx.arc(pumpPos[0], pumpPos[1], (hydrantSpacingM / 2) * pixelsPerMeter, 0, Math.PI * 2);
      cx.fillStyle = "rgba(29,95,138,0.08)";
      cx.strokeStyle = "rgba(29,95,138,0.55)";
      cx.setLineDash([5, 4]);
      cx.fill();
      cx.stroke();
      cx.setLineDash([]);
    }
    branchPosts.forEach((post) => {
      cx.fillStyle = "rgba(34,197,94,0.08)";
      cx.strokeStyle = "rgba(22,163,74,0.35)";
      cx.beginPath();
      cx.arc(post.pt[0], post.pt[1], (hydrantSpacingM / 2) * pixelsPerMeter, 0, Math.PI * 2);
      cx.fill();
      cx.stroke();
    });
    cx.restore();

    // Main pipe route & all branches
    branches.forEach((b, bIdx) => {
      if (b.pts.length === 0) return;
      const isActive = bIdx === activeBranchIdx;
      cx.lineWidth = bIdx === 0 ? 3.5 : 2.8;
      cx.strokeStyle = isActive ? "#1d5f8a" : "#4b7b9d";
      cx.lineJoin = "round";
      cx.beginPath();
      b.pts.forEach((pt, idx) => (idx ? cx.lineTo(pt[0], pt[1]) : cx.moveTo(pt[0], pt[1])));
      cx.stroke();

      // Tee junction dot for branches
      if (bIdx > 0) {
        cx.fillStyle = "#1d5f8a";
        cx.beginPath();
        cx.arc(b.pts[0][0], b.pts[0][1], 5, 0, Math.PI * 2);
        cx.fill();
      }

      for (let i = 1; i < b.pts.length; i++) {
        if (i - 1 < b.segsM.length) {
          const a = b.pts[i - 1];
          const p2 = b.pts[i];
          const mx = (a[0] + p2[0]) / 2;
          const my = (a[1] + p2[1]) / 2;
          const label = `${b.segsM[i - 1]}m`;
          cx.font = "bold 10px sans-serif";
          const w = cx.measureText(label).width + 8;
          cx.fillStyle = "rgba(255,255,255,0.92)";
          cx.fillRect(mx - w / 2, my - 9, w, 16);
          cx.strokeStyle = "#1d5f8a";
          cx.lineWidth = 1;
          cx.strokeRect(mx - w / 2, my - 9, w, 16);
          cx.fillStyle = "#1d5f8a";
          cx.fillText(label, mx - w / 2 + 4, my + 2.5);
        }
      }
    });

    // Live rubber-band preview from active branch tip
    if (step === 3 && tool === "pipe" && !branchPickMode && activeBranch && activeBranch.pts.length > 0 && hoverPos) {
      const last = activeBranch.pts[activeBranch.pts.length - 1];
      cx.save();
      cx.strokeStyle = "#1d5f8a";
      cx.lineWidth = 2;
      cx.setLineDash([6, 4]);
      cx.beginPath();
      cx.moveTo(last[0], last[1]);
      cx.lineTo(hoverPos[0], hoverPos[1]);
      cx.stroke();
      cx.setLineDash([]);
      cx.restore();
    }

    // Auto-calculated Hydrant Posts across Main & Branches
    branchPosts.forEach((bp, i) => {
      cx.fillStyle = bp.isEnd ? "#ED2100" : "#b91c1c";
      cx.beginPath();
      cx.arc(bp.pt[0], bp.pt[1], 8.5, 0, Math.PI * 2);
      cx.fill();
      cx.strokeStyle = "#6B1724";
      cx.lineWidth = 2;
      cx.stroke();
      cx.fillStyle = "#14202b";
      cx.font = "bold 11px sans-serif";
      cx.fillText(
        bp.isEnd ? `P${i + 1} End (${bp.distM}m)` : `P${i + 1} (${bp.distM}m)`,
        bp.pt[0] + 11,
        bp.pt[1] - 7
      );
    });

    if (tankPos) {
      cx.fillStyle = "#1d5f8a";
      cx.fillRect(tankPos[0] - 12, tankPos[1] - 12, 24, 24);
      cx.fillStyle = "#14202b";
      cx.font = "bold 12px sans-serif";
      cx.fillText("Tank", tankPos[0] + 15, tankPos[1] - 8);
    }

    if (pumpPos) {
      cx.fillStyle = "#6B1724";
      cx.fillRect(pumpPos[0] - 12, pumpPos[1] - 12, 24, 24);
      cx.fillStyle = "#14202b";
      cx.font = "bold 12px sans-serif";
      cx.fillText("Pump", pumpPos[0] + 15, pumpPos[1] - 8);
    }

    // North / South / East / West Compass Rose (Top-Right of Canvas)
    const compX = cv.width - 42;
    const compY = 44;
    cx.save();
    cx.fillStyle = "rgba(255, 255, 255, 0.92)";
    cx.strokeStyle = "#cbd5e1";
    cx.lineWidth = 1.2;
    cx.beginPath();
    cx.arc(compX, compY, 26, 0, Math.PI * 2);
    cx.fill();
    cx.stroke();

    cx.fillStyle = "#ED2100";
    cx.beginPath();
    cx.moveTo(compX, compY - 14);
    cx.lineTo(compX - 4, compY);
    cx.lineTo(compX + 4, compY);
    cx.closePath();
    cx.fill();

    cx.fillStyle = "#334155";
    cx.beginPath();
    cx.moveTo(compX, compY + 14);
    cx.lineTo(compX - 4, compY);
    cx.lineTo(compX + 4, compY);
    cx.closePath();
    cx.fill();

    cx.strokeStyle = "#64748b";
    cx.lineWidth = 1;
    cx.beginPath();
    cx.moveTo(compX - 11, compY);
    cx.lineTo(compX + 11, compY);
    cx.stroke();

    cx.font = "bold 9px sans-serif";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillStyle = "#ED2100";
    cx.fillText("N", compX, compY - 20);
    cx.fillStyle = "#334155";
    cx.fillText("S", compX, compY + 20);
    cx.fillText("W", compX - 19, compY);
    cx.fillText("E", compX + 19, compY);
    cx.restore();

  }, [branches, activeBranch, activeBranchIdx, branchPickMode, branchPosts, pixelsPerMeter, hydrantSpacingM, pumpPos, tankPos, tankPumpDistM, hoverPos, step, tool]);

  useEffect(() => {
    if (step === 2 || step === 3) {
      drawCanvas();
    }
  }, [drawCanvas, hasImage, step, toolOpen]);

  const validateStep = (s: number): string | null => {
    if (s === 1) {
      if (!projectName.trim())
        return "Please enter the Project / Company Name before continuing.";
    }
    if (s === 2) {
      if (!tankPos) return "Please click on the plan to place the Water Tank.";
      if (!pumpPos) return "Please click on the plan to place the Pump Room.";
      if (!tankPumpDistM || tankPumpDistM <= 0)
        return "Please enter a valid distance between Tank and Pump Room.";
    }
    if (s === 3) {
      if (pendingCanvasInput)
        return "Please click 'Set' (or press Enter) to confirm the pending pipe segment distance on the canvas.";
      if (totalPipeLengthM <= 0)
        return "Please draw at least 1 pipe segment from Pump Room toward the end point.";
    }
    return null;
  };

  const goToStep = (nextStep: number) => {
    if (nextStep > step) {
      for (let s = step; s < nextStep; s++) {
        const err = validateStep(s);
        if (err) {
          setStageError(err);
          if (s !== step) setStep(s);
          return;
        }
      }
    }
    setStageError(null);

    if ((step === 2 || step === 3) && canvasRef.current) {
      try {
        setPlanSnapshot(canvasRef.current.toDataURL("image/png"));
      } catch {
        // ignore tainted canvas errors
      }
    }
    if (nextStep === 2 && tool === "pipe") {
      setTool("tank");
    }
    if (nextStep === 3) {
      setTool("pipe");
      setBranchPickMode(false);
      const startPump: Point = pumpPos || [120, 225];
      if (!pumpPos) setPumpPos(startPump);
      if (branches.length === 0) {
        setBranches([{ pts: [startPump], segsM: [] }]);
        setActiveBranchIdx(0);
      }
    }
    setStep(nextStep);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const cv = canvasRef.current;
    if (!cv || pendingCanvasInput) return;
    const r = cv.getBoundingClientRect();
    const p: Point = [
      ((e.clientX - r.left) * cv.width) / r.width,
      ((e.clientY - r.top) * cv.height) / r.height,
    ];

    if (tool === "tank") {
      setTankPos(p);
      setTool("pump");
    } else if (tool === "pump") {
      setPumpPos(p);
      if (tankPos) {
        const mx = (tankPos[0] + p[0]) / 2;
        const my = (tankPos[1] + p[1]) / 2;
        setPendingTankPumpInput({
          xPct: Math.min(78, Math.max(15, (mx / cv.width) * 100)),
          yPct: Math.min(82, Math.max(18, (my / cv.height) * 100)),
          valueM: String(tankPumpDistM || 6),
        });
      }
    } else if (tool === "pipe") {
      if (branchPickMode) {
        let nearest:
          | { branchIdx: number; segmentIdx: number; proj: Point; t: number; dist: number }
          | undefined;

        branches.forEach((branch, branchIdx) => {
          for (let segmentIdx = 0; segmentIdx < branch.segsM.length; segmentIdx++) {
            const a = branch.pts[segmentIdx];
            const b = branch.pts[segmentIdx + 1];
            if (!a || !b || branch.segsM[segmentIdx] <= 0) continue;
            const result = distToSegment(p, a, b);
            if (!nearest || result.dist < nearest.dist) {
              nearest = { branchIdx, segmentIdx, ...result };
            }
          }
        });

        if (!nearest || nearest.dist > 18) {
          setStageError("Click close to an existing pipe segment to start a branch.");
          return;
        }

        const { branchIdx, segmentIdx, proj, t } = nearest;
        const nextBranches = branches.map((branch, index) => {
          if (index !== branchIdx || t <= 0.001 || t >= 0.999) return branch;

          const segmentLength = branch.segsM[segmentIdx];
          const firstLength = Math.round(segmentLength * t * 10) / 10;
          const secondLength = Math.round((segmentLength - firstLength) * 10) / 10;
          if (firstLength < 0.1 || secondLength < 0.1) return branch;

          return {
            pts: [
              ...branch.pts.slice(0, segmentIdx + 1),
              proj,
              ...branch.pts.slice(segmentIdx + 1),
            ],
            segsM: [
              ...branch.segsM.slice(0, segmentIdx),
              firstLength,
              secondLength,
              ...branch.segsM.slice(segmentIdx + 1),
            ],
          };
        });

        const newBranchIdx = nextBranches.length;
        nextBranches.push({ pts: [proj], segsM: [] });
        setBranches(nextBranches);
        setActiveBranchIdx(newBranchIdx);
        setBranchPickMode(false);
        setStageError(null);
        return;
      }

      const activeBranch = branches[activeBranchIdx];
      if (!activeBranch) return;
      const prevPt = activeBranch.pts[activeBranch.pts.length - 1];
      if (Math.hypot(p[0] - prevPt[0], p[1] - prevPt[1]) < 4) return;

      const nextPoints = [...activeBranch.pts, p];
      setBranches((prev) =>
        prev.map((branch, index) =>
          index === activeBranchIdx ? { ...branch, pts: nextPoints } : branch
        )
      );
      setPendingCanvasInput({
        xPct: Math.min(78, Math.max(12, (p[0] / cv.width) * 100)),
        yPct: Math.min(82, Math.max(16, (p[1] / cv.height) * 100)),
        branchIdx: activeBranchIdx,
        valueM: String(nextStepInputM || 30),
      });
    }
  };

  const confirmTankPumpDistance = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pendingTankPumpInput) return;
    setTankPumpDistM(Math.max(1, Number(pendingTankPumpInput.valueM) || 6));
    setPendingTankPumpInput(null);
  };

  const confirmPendingCanvasDistance = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pendingCanvasInput) return;
    const val = Number(pendingCanvasInput.valueM);
    if (!Number.isFinite(val) || val <= 0) {
      setStageError("Enter a pipe segment distance greater than 0 metres.");
      return;
    }
    const { branchIdx } = pendingCanvasInput;
    setBranches((prev) =>
      prev.map((branch, index) =>
        index === branchIdx ? { ...branch, segsM: [...branch.segsM, val] } : branch
      )
    );
    setNextStepInputM(val);
    setPendingCanvasInput(null);
    setStageError(null);
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const activeBranch = branches[activeBranchIdx];
    if (step !== 3 || tool !== "pipe" || !activeBranch || activeBranch.pts.length === 0) {
      if (hoverPos) setHoverPos(null);
      return;
    }
    const cv = canvasRef.current;
    if (!cv) return;
    const r = cv.getBoundingClientRect();
    setHoverPos([
      ((e.clientX - r.left) * cv.width) / r.width,
      ((e.clientY - r.top) * cv.height) / r.height,
    ]);
  };

  const handleUndo = () => {
    if (pendingCanvasInput) {
      const { branchIdx } = pendingCanvasInput;
      if (branchIdx > 0 && branches[branchIdx]?.pts.length === 2) {
        setBranches((prev) => prev.filter((_, index) => index !== branchIdx));
        setActiveBranchIdx(branchIdx - 1);
      } else {
        setBranches((prev) =>
          prev.map((branch, index) =>
            index === branchIdx ? { ...branch, pts: branch.pts.slice(0, -1) } : branch
          )
        );
      }
      setPendingCanvasInput(null);
    } else if (step === 3 && branches[activeBranchIdx]?.pts.length > 1) {
      setBranches((prev) =>
        prev.map((branch, index) =>
          index === activeBranchIdx
            ? {
                pts: branch.pts.slice(0, -1),
                segsM: branch.segsM.slice(0, -1),
              }
            : branch
        )
      );
    } else if (step === 3 && activeBranchIdx > 0) {
      setBranches((prev) => prev.filter((_, index) => index !== activeBranchIdx));
      setActiveBranchIdx(activeBranchIdx - 1);
    } else if (tool === "pump") {
      setPumpPos(null);
    } else if (tool === "tank") {
      setTankPos(null);
    }
  };

  const handleClear = () => {
    if (step === 3) {
      const startPump: Point = pumpPos || [120, 225];
      setBranches([{ pts: [startPump], segsM: [] }]);
      setActiveBranchIdx(0);
      setBranchPickMode(false);
    }
    setPendingCanvasInput(null);
    if (step === 2) {
      setPumpPos(null);
      setTankPos(null);
    }
    setPlanSnapshot("");
  };

  const handlePlanUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const img = new Image();
    img.onload = () => {
      bgImgRef.current = img;
      setHasImage(true);
      drawCanvas();
    };
    img.src = URL.createObjectURL(f);
  };

  // Complete IS-Standard BOQ (Each Hydrant Post = 1 LV + 1 Swing Hose Reel + 1 RRL Hose + 1 Nozzle + 1 Hose Box + Fittings)
  const boqCalculation = useMemo(() => {
    const items: BoqItemDef[] = [
      {
        key: "p150",
        desc: "Supply & Installation of MS 'C' Class Pipe 150 NB (Suction & Pump Header)",
        unit: "Rm",
        rate: 5800,
      },
      {
        key: "p100",
        desc: "Supply & Installation of MS 'C' Class Pipe 100 NB (Main Hydrant Line)",
        unit: "Rm",
        rate: 4800,
      },
      {
        key: "p80",
        desc: "Supply & Installation of MS 'C' Class Pipe 80 NB (Hydrant Post Branches)",
        unit: "Rm",
        rate: 3400,
      },
      {
        key: "p25",
        desc: "Supply & Installation of MS 'C' Class Pipe 25 NB (Hose Reel Feed & Drain)",
        unit: "Rm",
        rate: 2000,
      },
      {
        key: "hyd",
        desc: "Hydrant Post Assembly: SS Single-Headed Landing Valve (63 NB, OMEX)",
        unit: "Nos",
        rate: 15000,
      },
      {
        key: "hr",
        desc: "Hydrant Post Assembly: Swing Fire Hose Reel (19mm x 30m, OMEX)",
        unit: "Nos",
        rate: 20000,
      },
      {
        key: "hose",
        desc: "Hydrant Post Assembly: RRL Fabric Lined Hose Pipe (65mm x 15m, OMEX)",
        unit: "Nos",
        rate: 15000,
      },
      {
        key: "noz",
        desc: "Hydrant Post Assembly: SS Instantaneous Nozzle (65mm x 20mm, OMEX)",
        unit: "Nos",
        rate: 6500,
      },
      {
        key: "box",
        desc: "Hydrant Post Assembly: Fire Hose Box Cabinet",
        unit: "Set",
        rate: 14000,
      },
      {
        key: "fdc",
        desc: "Two-Way Fire Brigade Inlet Connection",
        unit: "Nos",
        rate: 25000,
      },
      {
        key: "mp",
        desc: `Electrical Main Fire Pump (${hydraulics.mainFlowLpm} LPM, ${hydraulics.totalPumpHeadM}m Head)`,
        unit: "Nos",
        rate: 400000,
      },
      {
        key: "jp",
        desc: `Fire Jockey Pump (${hydraulics.jockeyFlowLpm} LPM, ${hydraulics.totalPumpHeadM}m Head, Kirloskar)`,
        unit: "Nos",
        rate: 185000,
      },
      {
        key: "panel",
        desc: "Fire Electrical Control Panel with Pressure Gauge & Cabling",
        unit: "Nos",
        rate: 125000,
      },
      {
        key: "bfv150",
        desc: "Butterfly Valve 150 NB (Pump Suction Isolation)",
        unit: "Nos",
        rate: 19500,
      },
      {
        key: "bfv100",
        desc: "Butterfly Valve 100 NB (Header & Post Isolation)",
        unit: "Nos",
        rate: 16500,
      },
      {
        key: "nrv100",
        desc: "NRV / Check Valve 100 NB (Pump Discharge)",
        unit: "Nos",
        rate: 17500,
      },
      {
        key: "exp100",
        desc: "Rubber Expansion Joint 100 NB (Pump Vibration Isolation)",
        unit: "Nos",
        rate: 16500,
      },
      {
        key: "ctrl",
        desc: "Pressure Gauge, Pressure Switch & 25 NB Air Release Valve Set",
        unit: "Set",
        rate: 20000,
      },
      {
        key: "bv25",
        desc: "Ball Valve 25/20 NB (Hose Reel & Drain Isolation, Zoloto)",
        unit: "Nos",
        rate: 3500,
      },
    ];

    if (includeStandbyPump) {
      items.push({
        key: "sp",
        desc: `Standby Diesel/Electric Fire Pump (${hydraulics.mainFlowLpm} LPM, ${hydraulics.totalPumpHeadM}m Head)`,
        unit: "Nos",
        rate: 550000,
      });
    }

    const qtyMap: Record<string, number> = {
      p150: hydraulics.suctionPipe150NbM,
      p100: hydraulics.mainHeader100NbM,
      p80: hydraulics.branch80NbM,
      p25: hydraulics.hoseReel25NbM,
      hyd: postCount,
      hr: postCount,
      hose: postCount,
      noz: postCount,
      box: postCount,
      fdc: 1,
      mp: 1,
      jp: 1,
      panel: 1,
      bfv150: 2,
      bfv100: Math.max(4, postCount + 2),
      nrv100: 2,
      exp100: 2,
      ctrl: 1,
      bv25: Math.max(2, postCount + 2),
      sp: includeStandbyPump ? 1 : 0,
    };

    let subtotal = 0;
    const rows = items.map((it) => {
      const qty = qtyMap[it.key] || 0;
      const amount = qty * it.rate;
      subtotal += amount;
      return { ...it, qty, amount };
    });

    const locationAdj = subtotal * locationFactor;
    const preVat = subtotal + locationAdj;
    const vat = (preVat * VAT_PCT) / 100;
    const total = preVat + vat;
    const g = RANGE_PCT / 100;

    return {
      rows,
      subtotal,
      locationAdj,
      preVat,
      vat,
      total,
      rangeLow: total * (1 - g),
      rangeHigh: total * (1 + g),
    };
  }, [postCount, hydraulics, includeStandbyPump, locationFactor]);

  const handleDownloadCsv = () => {
    const headerRows = [
      ["BolteK Enterprise Pvt. Ltd. - Single-Floor Hydrant BOQ", projectName || buildingType],
      ["Hydraulic Demand", `${hydraulics.mainFlowLpm} LPM @ ${hydraulics.totalPumpHeadM}m Head`],
      ["Hydrant Posts", `${postCount} Posts (${cumulativePostDistancesM.join("m, ")}m)`],
      ["Disclaimer", DISCLAIMER_TEXT],
      ["Item", "Unit", "Qty", "Rate (NPR)", "Amount (NPR)"],
    ];
    const itemRows = boqCalculation.rows.map((r) => [
      r.desc,
      r.unit,
      r.qty,
      r.rate,
      Math.round(r.amount),
    ]);
    const summaryRows = [
      ["Supply & Installation Subtotal", "", "", "", Math.round(boqCalculation.subtotal)],
      ["Outstation Adjustment", "", "", "", Math.round(boqCalculation.locationAdj)],
      ["Total Before VAT", "", "", "", Math.round(boqCalculation.preVat)],
      ["VAT (13%)", "", "", "", Math.round(boqCalculation.vat)],
      ["Total Including VAT", "", "", "", Math.round(boqCalculation.total)],
    ];
    const csv = [...headerRows, ...itemRows, ...summaryRows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "hydrant-boq.csv";
    a.click();
  };

  const handleDownloadPdf = async () => {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const logoDataUrl = await loadLogoDataUrl();

    const drawHeader = (subtitle: string) => {
      doc.setFillColor(107, 23, 36);
      doc.rect(0, 0, pageW, 24, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("BolteK Enterprise Pvt. Ltd.", 14, 10.5);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text(subtitle, 14, 17);
    };

    const applyPageOverlayAndDisclaimer = (pageNum: number, totalPages: number) => {
      doc.setPage(pageNum);

      if (logoDataUrl) {
        try {
          const gState = doc.GState({ opacity: 0.06 });
          doc.saveGraphicsState();
          doc.setGState(gState);
          doc.addImage(logoDataUrl, "PNG", pageW / 2 - 42, pageH / 2 - 22, 84, 44);
          doc.restoreGraphicsState();
        } catch {
          // ignore if GState unsupported
        }
      }

      doc.setDrawColor(210, 200, 195);
      doc.line(14, pageH - 18, pageW - 14, pageH - 18);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.2);
      doc.setTextColor(100, 100, 100);
      const wrapped = doc.splitTextToSize(DISCLAIMER_TEXT, pageW - 42);
      doc.text(wrapped, 14, pageH - 13.5);
      doc.text(`Page ${pageNum} of ${totalPages}`, pageW - 14, pageH - 8, { align: "right" });
    };

    // PAGE 1: Project Summary, Hydraulic Design & Site Plan Layout
    drawHeader("Tarakeshwor-2, Kathmandu | +977-9766866032 | boltekenterprise.com.np");

    let y = 33;
    doc.setTextColor(20, 32, 43);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(`Single-Floor Fire Hydrant System Estimate`, 14, y);
    y += 7;

    doc.setFillColor(250, 249, 246);
    doc.setDrawColor(220, 212, 198);
    doc.roundedRect(14, y, 182, 34, 2, 2, "FD");
    doc.setFontSize(9.5);
    doc.setFont("helvetica", "bold");
    doc.text(`Project: ${projectName || buildingType}`, 18, y + 7);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.text(`Facility Type: ${buildingType}`, 18, y + 13);
    doc.text(`Location: ${locationFactor > 0 ? "Outside Kathmandu Valley (+6%)" : "Kathmandu Valley"}`, 110, y + 13);
    doc.text(`Tank to Pump Distance: ${tankPumpDistM} m   |   Total Pipe Run: ${totalPipeLengthM.toFixed(1)} m`, 18, y + 19);
    doc.text(`Hydrant Posts (${postCount}): ${cumulativePostDistancesM.join("m, ")}m`, 18, y + 25);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(107, 23, 36);
    doc.text(
      `Hydraulic Demand (IS 3844 / 13039): ${hydraulics.mainFlowLpm} LPM @ ${hydraulics.totalPumpHeadM}m Head (Jockey: ${hydraulics.jockeyFlowLpm} LPM)`,
      18,
      y + 31
    );

    y += 42;
    doc.setTextColor(20, 32, 43);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.text("Site Plan & Hydrant Post Layout (Top View)", 14, y);
    y += 4;

    if (planSnapshot) {
      try {
        doc.addImage(planSnapshot, "PNG", 14, y, 182, 95);
        y += 102;
      } catch {
        y += 6;
      }
    } else {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text("No site plan snapshot captured.", 14, y + 8);
      y += 16;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(107, 23, 36);
    doc.text(
      `Estimated Budget Range (incl. 13% VAT): NPR ${fmtNpr(boqCalculation.rangeLow)} - ${fmtNpr(
        boqCalculation.rangeHigh
      )}`,
      14,
      y + 4
    );

    // PAGE 2+: Full IS Standard Supply & Installation BOQ
    doc.addPage();
    drawHeader(`Supply & Installation BOQ | ${projectName || buildingType}`);

    y = 32;
    doc.setTextColor(20, 32, 43);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("IS Standard Supply & Installation Bill of Quantities (NPR)", 14, y);
    y += 5;

    const drawBoqHeader = (topY: number) => {
      doc.setFillColor(243, 239, 230);
      doc.rect(14, topY, 182, 7.5, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      doc.setTextColor(107, 23, 36);
      doc.text("Particular", 16, topY + 5);
      doc.text("Unit", 122, topY + 5);
      doc.text("Qty", 138, topY + 5, { align: "right" });
      doc.text("Rate (NPR)", 165, topY + 5, { align: "right" });
      doc.text("Amount (NPR)", 194, topY + 5, { align: "right" });
      return topY + 10;
    };

    y = drawBoqHeader(y);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(20, 32, 43);
    boqCalculation.rows.forEach((r) => {
      if (y > pageH - 28) {
        doc.addPage();
        drawHeader(`Supply & Installation BOQ (cont.) | ${projectName || buildingType}`);
        y = drawBoqHeader(30);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(20, 32, 43);
      }
      doc.setFontSize(8);
      doc.text(r.desc.slice(0, 62), 16, y);
      doc.text(r.unit, 122, y);
      doc.text(String(r.qty), 138, y, { align: "right" });
      doc.text(fmtNpr(r.rate), 165, y, { align: "right" });
      doc.text(fmtNpr(r.amount), 194, y, { align: "right" });
      y += 5.4;
    });

    y += 2;
    doc.setDrawColor(200);
    doc.line(14, y, 196, y);
    y += 5.5;

    const summaryLines: [string, number, boolean?][] = [
      ["Supply & Installation Subtotal", boqCalculation.subtotal],
      ...(boqCalculation.locationAdj > 0
        ? ([["Outstation Logistics (+6%)", boqCalculation.locationAdj]] as [string, number][])
        : []),
      ["Total Before VAT", boqCalculation.preVat, true],
      [`VAT (${VAT_PCT}%)`, boqCalculation.vat],
      ["Total Including VAT", boqCalculation.total, true],
    ];

    summaryLines.forEach(([label, val, bold]) => {
      if (y > pageH - 28) {
        doc.addPage();
        drawHeader(`Cost Summary | ${projectName || buildingType}`);
        y = 32;
      }
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(9);
      doc.setTextColor(20, 32, 43);
      doc.text(label, 120, y);
      doc.text(fmtNpr(val), 194, y, { align: "right" });
      y += 5.5;
    });

    y += 4;
    if (y > pageH - 35) {
      doc.addPage();
      drawHeader(`Scope & Terms | ${projectName || buildingType}`);
      y = 32;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(107, 23, 36);
    doc.text("Customer Scope & Standard Notes:", 14, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.setTextColor(60, 60, 60);
    doc.text("• All civil works, water tank construction, site arrangements, and electrical power supply are under customer scope.", 14, y + 5.5);
    doc.text("• Delivery & installation timeline: 1–2 months from confirmed order.", 14, y + 10.5);

    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      applyPageOverlayAndDisclaimer(i, totalPages);
    }

    const safeFile = (projectName || buildingType || "hydrant")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    doc.save(`${safeFile}-hydrant-estimate.pdf`);
  };

  const whatsappSummary = encodeURIComponent(
    `Hello BolteK, I prepared a Single-Floor Fire Hydrant estimate:\nProject: ${projectName || buildingType
    }\nHydrant Posts: ${postCount} (at ${cumulativePostDistancesM.join("m, ")}m)\nPipe: ${totalPipeLengthM.toFixed(
      1
    )} m | Demand: ${hydraulics.mainFlowLpm} LPM @ ${hydraulics.totalPumpHeadM
    }m Head\nContact phone / WhatsApp: ${contactPhone || "Not provided"}\nEstimated Range (incl. VAT): NPR ${fmtNpr(boqCalculation.rangeLow)} – ${fmtNpr(
      boqCalculation.rangeHigh
    )}`
  );

  if (!toolOpen) {
    return (
      <div className="min-h-screen bg-ivory-100">
        <Navbar />
        <main className="pt-32 pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <header className="max-w-3xl">
              <span className="mb-4 inline-block rounded-full border border-burgundy-200 bg-burgundy-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-burgundy-700">
                Preliminary Estimate Tool
              </span>
              <h1 className="text-4xl font-bold tracking-tight text-burgundy-900 sm:text-5xl">
                Fire Hydrant System Cost Estimator Nepal
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-gray-700">
                Build a preliminary supply-and-installation budget for a single-floor hydrant layout. Add a plan, place the tank and pump, draw pipe routes, review estimated hydraulics, and prepare a quote summary.
              </p>
              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold leading-relaxed text-amber-900">
                Important scope limit: this calculator is a single-floor, top-view estimate. It does not design multi-storey risers or replace building-specific fire-engineering calculations. Most multi-storey projects need a site survey and a separate engineered design.
              </p>
              <button
                type="button"
                onClick={() => setToolOpen(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-burgundy-700 px-6 py-3 font-semibold text-white hover:bg-burgundy-800"
              >
                Open hydrant estimator <ArrowRight className="h-4 w-4" />
              </button>
            </header>

            <section className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className="rounded-2xl border border-ivory-300 bg-white p-6">
                <h2 className="text-xl font-bold text-burgundy-900">What it estimates</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  The five-step tool records the project and facility type, tank/pump position, pipe route, estimated demand, and a preliminary bill of quantities. It includes local rate assumptions, VAT, and a six-percent logistics allowance for locations outside Kathmandu Valley.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">
                  The facility presets are broad reference profiles. A school, hospital, residence, office, or high-hazard process can have different risk and occupancy requirements; verify the assumptions and final equipment sizing for the actual use.
                </p>
              </div>
              <div className="rounded-2xl border border-ivory-300 bg-white p-6">
                <h2 className="text-xl font-bold text-burgundy-900">Standards, scope, and privacy</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  The estimate currently uses IS 3844 and IS 13039 as preliminary reference inputs. These are Indian standards, not Nepal code approval and not a substitute for NBC 107, applicable NFPA provisions, or local authority requirements. A competent Nepal fire-safety engineer must verify the design.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">
                  Civil construction, tank construction, and electrical supply are excluded. Your inputs stay in this browser session; they are not saved to BolteK servers. Only if you choose WhatsApp at the quote step will a draft containing your project summary and optional phone number be opened for you to review.
                </p>
              </div>
            </section>

            <section className="mt-12 rounded-2xl border border-ivory-300 bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-burgundy-900">Hydrant estimator FAQs</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div>
                  <h3 className="font-bold text-burgundy-900">Can I estimate a multi-storey building?</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">No. This tool models one floor in top view and does not size risers between floors. Request an engineered assessment for multi-storey buildings.</p>
                </div>
                <div>
                  <h3 className="font-bold text-burgundy-900">Why does it refer to Indian IS standards?</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">IS 3844 and IS 13039 currently supply reference inputs for this preliminary estimate. They do not establish Nepal compliance; the final design must be checked against NBC 107, applicable NFPA requirements, and local authority direction.</p>
                </div>
                <div>
                  <h3 className="font-bold text-burgundy-900">Does the estimate include all project costs?</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">No. Civil works, tank construction, electrical supply, site-specific requirements, and final engineering are excluded. The displayed budget is preliminary and subject to a survey.</p>
                </div>
                <div>
                  <h3 className="font-bold text-burgundy-900">How do I send the estimate to BolteK?</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">Enter an optional phone or WhatsApp number on the quote screen and select WhatsApp. It opens a draft addressed to BolteK with your project and estimate summary; you choose whether to send it.</p>
                </div>
              </div>
            </section>
            <RelatedResources
              context="fire hydrant system cost estimator Nepal hose reel"
              currentKind="tool"
            />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <ToolModal title="Single-Floor Fire Hydrant Estimator" onClose={closeTool}>
      <main className="py-4 px-4 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto flex flex-col">
        {/* Clean Tab-Based Stage Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1 text-xs font-semibold text-burgundy-700 hover:text-scarlet-600 px-3 py-2 rounded-xl bg-white border border-ivory-300 w-fit shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Tools</span>
          </Link>

          <div
            role="tablist"
            aria-label="Hydrant Estimator Stages"
            className="flex-1 grid grid-cols-5 bg-white rounded-xl border border-ivory-300 p-1 gap-1"
          >
            {STEPS.map((s) => {
              const isActive = step === s.id;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => goToStep(s.id)}
                  className={`px-2.5 py-2 rounded-lg text-center transition-all text-xs font-bold truncate ${isActive
                    ? "bg-burgundy-700 text-white shadow-xs"
                    : "text-gray-600 hover:bg-ivory-100 hover:text-burgundy-900"
                    }`}
                >
                  {s.id}. {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-Screen Main Card */}
        <div className="relative bg-white rounded-2xl p-4 sm:p-5 border border-ivory-300 shadow-xs flex-1 flex flex-col justify-between overflow-hidden">
          <img
            src="/logo.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 opacity-[0.04]"
          />

          <div className="relative z-10 flex-1 flex flex-col justify-between">
            {stageError && (
              <div className="mb-3 px-4 py-2 rounded-xl bg-scarlet-50 border border-scarlet-300 text-scarlet-800 text-xs font-bold flex items-center justify-between">
                <span>{stageError}</span>
                <button
                  type="button"
                  onClick={() => setStageError(null)}
                  className="text-scarlet-600 hover:text-scarlet-900 ml-3"
                >
                  &times;
                </button>
              </div>
            )}
            {/* STEP 1: Project & Building Type (Sets Landing Valve Spacing & Flow) */}
            {step === 1 && (
              <section className="space-y-5">
                <h2 className="text-lg font-bold text-burgundy-900">
                  1. Project &amp; Building Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Project / Company Name *
                    </label>
                    <input
                      type="text"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      placeholder="e.g. Warehouse, Birgunj"
                      className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Facility / Occupancy Type
                    </label>
                    <select
                      value={occupancy}
                      onChange={(e) => setOccupancy(e.target.value as OccupancyKey)}
                      className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2.5 text-sm font-medium"
                    >
                      {Object.entries(OCCUPANCY_PROFILES).map(([key, val]) => (
                        <option key={key} value={key}>
                          {val.label}
                        </option>
                      ))}
                    </select>
                    <p className="mt-1 text-[11px] leading-relaxed text-gray-500">
                      These are broad presets, not use-specific calculations. Verify occupant load, hazard, and code requirements for the actual facility.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      How tall is the space?
                    </label>
                    <select
                      value={heightPreset}
                      onChange={(e) =>
                        setHeightPreset(e.target.value as "standard" | "highbay" | "tall")
                      }
                      className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2.5 text-sm font-medium"
                    >
                      {HEIGHT_PRESETS.map((h) => (
                        <option key={h.id} value={h.id}>
                          {h.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Project Location
                    </label>
                    <select
                      value={locationFactor}
                      onChange={(e) => setLocationFactor(Number(e.target.value))}
                      className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2.5 text-sm"
                    >
                      <option value={0}>Kathmandu Valley (Standard Rates)</option>
                      <option value={0.06}>Outside Valley (+6% Logistics)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2 flex items-end">
                    <label className="flex items-center gap-2.5 p-2.5 rounded-xl border border-ivory-300 bg-ivory-50 w-full cursor-pointer text-xs font-semibold text-burgundy-900">
                      <input
                        type="checkbox"
                        checked={includeStandbyPump}
                        disabled={occProfile.defaultStandby}
                        onChange={(e) => setCriticalBackup(e.target.checked)}
                        className="h-4 w-4 rounded text-burgundy-600"
                      />
                      <span>
                        {occProfile.defaultStandby
                          ? "24/7 Backup Pump (Auto-Included for Industrial)"
                          : "Add 24/7 Backup Pump"}
                      </span>
                    </label>
                  </div>
                </div>

                <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-burgundy-900">
                    Auto-Assigned Standard: {occProfile.summary}
                  </span>
                  <span className="text-burgundy-700 font-semibold">
                    Hydrant Center Spacing: {hydrantSpacingM} m
                  </span>
                </div>

                <div className="flex justify-end pt-3 border-t border-ivory-200">
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-scarlet-600 hover:bg-scarlet-700 text-white text-sm font-bold shadow-xs transition-colors"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </section>
            )}

            {/* STEP 2: Tank & Pump Room */}
            {step === 2 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch h-full">
                <div className="lg:col-span-8 flex flex-col">
                  <div className="relative border border-ivory-300 rounded-xl overflow-hidden bg-white flex-1 flex items-center justify-center">
                    {/* Floating High-Visibility Suggestion Pill on Canvas */}
                    <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-10 max-w-[92%]">
                      <div
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-extrabold shadow-xl border-2 ${tankPos && pumpPos
                          ? "bg-emerald-600 text-white border-emerald-800"
                          : "bg-amber-400 text-stone-950 border-amber-600"
                          }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full animate-pulse shrink-0 ${tankPos && pumpPos ? "bg-white" : "bg-stone-950"
                            }`}
                        />
                        <span className="truncate">
                          {!tankPos && tool === "tank"
                            ? "Click on the plan to place Water Tank"
                            : !pumpPos
                              ? "Now click on the plan to place Pump Room"
                              : "Tank & Pump placed — click Continue"}
                        </span>
                      </div>
                    </div>
                    {/* Floating Inline Tank-to-Pump Distance Input on Canvas */}
                    {pendingTankPumpInput && (
                      <form
                        onSubmit={confirmTankPumpDistance}
                        style={{
                          left: `${pendingTankPumpInput.xPct}%`,
                          top: `${pendingTankPumpInput.yPct}%`,
                        }}
                        className="absolute z-20 -translate-x-1/2 -translate-y-full -mt-2 bg-white border-2 border-burgundy-700 rounded-xl shadow-xl px-2.5 py-2 flex items-center gap-1.5"
                      >
                        <span className="text-[11px] font-bold text-burgundy-900 whitespace-nowrap">
                          Tank↔Pump:
                        </span>
                        <input
                          type="number"
                          min={1}
                          step={0.5}
                          autoFocus
                          value={pendingTankPumpInput.valueM}
                          onChange={(e) =>
                            setPendingTankPumpInput((prev) =>
                              prev ? { ...prev, valueM: e.target.value } : null
                            )
                          }
                          className="w-14 rounded border border-ivory-300 px-1.5 py-0.5 text-xs font-bold text-burgundy-900 focus:outline-none focus:ring-2 focus:ring-burgundy-500"
                        />
                        <span className="text-[11px] text-gray-500">m</span>
                        <button
                          type="submit"
                          className="px-2 py-0.5 rounded bg-burgundy-700 hover:bg-burgundy-800 text-white text-[11px] font-bold"
                        >
                          Set
                        </button>
                      </form>
                    )}

                    <canvas
                      ref={canvasRef}
                      width={900}
                      height={450}
                      onClick={handleCanvasClick}
                      className="w-full max-h-[60vh] object-contain block cursor-crosshair touch-manipulation"
                    />
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between gap-3 bg-ivory-50/80 rounded-xl p-3.5 border border-ivory-200">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-burgundy-900">2. Tank &amp; Pump Room</h2>
                      <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white hover:bg-ivory-100 border border-ivory-300 text-[11px] font-semibold text-burgundy-900 cursor-pointer">
                        <Upload className="w-3 h-3" />
                        <span>Upload Plan</span>
                        <input type="file" accept="image/*" onChange={handlePlanUpload} className="hidden" />
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setTool("tank")}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${tool === "tank"
                          ? "bg-burgundy-700 text-white border-burgundy-700"
                          : "bg-white text-gray-700 border-ivory-300"
                          }`}
                      >
                        <Droplets className="w-3.5 h-3.5" />
                        <span>1. Pick Tank</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTool("pump")}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${tool === "pump"
                          ? "bg-burgundy-700 text-white border-burgundy-700"
                          : "bg-white text-gray-700 border-ivory-300"
                          }`}
                      >
                        <Cpu className="w-3.5 h-3.5" />
                        <span>2. Pick Pump</span>
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-burgundy-900 mb-1">
                        Distance Between Tank &amp; Pump Room (m)
                      </label>
                      <input
                        type="number"
                        min={1}
                        step={0.5}
                        value={tankPumpDistM}
                        onChange={(e) => setTankPumpDistM(Math.max(1, Number(e.target.value) || 1))}
                        className="w-full rounded-lg border border-ivory-300 bg-white px-3 py-2 text-sm font-semibold"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-lg bg-white border border-ivory-300 p-2">
                        <span className="text-[10px] text-gray-500 block">Tank</span>
                        <span className="font-bold text-burgundy-900">
                          {tankPos ? "Placed" : "Not placed"}
                        </span>
                      </div>
                      <div className="rounded-lg bg-white border border-ivory-300 p-2">
                        <span className="text-[10px] text-gray-500 block">Pump Room</span>
                        <span className="font-bold text-burgundy-900">
                          {pumpPos ? "Placed" : "Not placed"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => goToStep(1)}
                      className="px-3.5 py-2.5 rounded-xl bg-white border border-ivory-300 text-burgundy-900 text-xs font-semibold"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => goToStep(3)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-scarlet-600 hover:bg-scarlet-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Pipe Route & Circular Hydrant Coverage */}
            {step === 3 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch h-full">
                <div className="lg:col-span-8 flex flex-col">
                  <div className="relative border border-ivory-300 rounded-xl overflow-hidden bg-white flex-1 flex items-center justify-center">
                    {/* Floating High-Visibility Suggestion Pill on Canvas */}
                    <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-10 max-w-[92%]">
                      <div
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-extrabold shadow-xl border-2 ${
                          postCount > 0 && !pendingCanvasInput
                            ? "bg-emerald-600 text-white border-emerald-800"
                            : "bg-amber-400 text-stone-950 border-amber-600"
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full animate-pulse shrink-0 ${
                            postCount > 0 && !pendingCanvasInput ? "bg-white" : "bg-stone-950"
                          }`}
                        />
                        <span className="truncate">
                          {pendingCanvasInput
                            ? `Enter this ${pendingCanvasInput.branchIdx > 0 ? "branch " : ""}segment length`
                            : branchPickMode
                              ? "1/2: Click an existing pipe to set the branch start"
                              : isNewBranchAwaitingEndpoint
                                ? "2/2: Click the branch endpoint, then enter its length"
                              : totalPipeLengthM === 0
                                ? "Click along the pipe route from Pump Room to the end point"
                                : `Pipe: ${totalPipeLengthM}m • ${postCount} hydrant(s) • ~${hydrantSpacingM}m between hydrants`}
                        </span>
                      </div>
                    </div>

                    {/* Floating Inline Distance Input Directly on Canvas */}
                    {pendingCanvasInput && (
                      <form
                        onSubmit={confirmPendingCanvasDistance}
                        style={{
                          left: `${pendingCanvasInput.xPct}%`,
                          top: `${pendingCanvasInput.yPct}%`,
                        }}
                        className="absolute z-20 -translate-x-1/2 -translate-y-full -mt-2 bg-white border-2 border-burgundy-700 rounded-xl shadow-xl px-2.5 py-2 flex items-center gap-1.5"
                      >
                        <span className="text-[11px] font-bold text-burgundy-900 whitespace-nowrap">
                          {pendingCanvasInput.branchIdx === 0 ? "Main:" : `Branch ${pendingCanvasInput.branchIdx}:`}
                        </span>
                        <input
                          type="number"
                          min={1}
                          step={0.5}
                          autoFocus
                          value={pendingCanvasInput.valueM}
                          onChange={(e) =>
                            setPendingCanvasInput((prev) =>
                              prev ? { ...prev, valueM: e.target.value } : null
                            )
                          }
                          className="w-16 rounded border border-ivory-300 px-1.5 py-0.5 text-xs font-bold text-burgundy-900 focus:outline-none focus:ring-2 focus:ring-burgundy-500"
                        />
                        <span className="text-[11px] text-gray-500">m</span>
                        <button
                          type="submit"
                          className="px-2 py-0.5 rounded bg-burgundy-700 hover:bg-burgundy-800 text-white text-[11px] font-bold"
                        >
                          Set
                        </button>
                      </form>
                    )}

                    {/* Floating Inline Tank-to-Pump Distance Input on Canvas */}
                    {pendingTankPumpInput && (
                      <form
                        onSubmit={confirmTankPumpDistance}
                        style={{
                          left: `${pendingTankPumpInput.xPct}%`,
                          top: `${pendingTankPumpInput.yPct}%`,
                        }}
                        className="absolute z-20 -translate-x-1/2 -translate-y-full -mt-2 bg-white border-2 border-burgundy-700 rounded-xl shadow-xl px-2.5 py-2 flex items-center gap-1.5"
                      >
                        <span className="text-[11px] font-bold text-burgundy-900 whitespace-nowrap">
                          Tank↔Pump:
                        </span>
                        <input
                          type="number"
                          min={1}
                          step={0.5}
                          autoFocus
                          value={pendingTankPumpInput.valueM}
                          onChange={(e) =>
                            setPendingTankPumpInput((prev) =>
                              prev ? { ...prev, valueM: e.target.value } : null
                            )
                          }
                          className="w-14 rounded border border-ivory-300 px-1.5 py-0.5 text-xs font-bold text-burgundy-900 focus:outline-none focus:ring-2 focus:ring-burgundy-500"
                        />
                        <span className="text-[11px] text-gray-500">m</span>
                        <button
                          type="submit"
                          className="px-2 py-0.5 rounded bg-burgundy-700 hover:bg-burgundy-800 text-white text-[11px] font-bold"
                        >
                          Set
                        </button>
                      </form>
                    )}

                    <canvas
                      ref={canvasRef}
                      width={900}
                      height={450}
                      onClick={handleCanvasClick}
                      onMouseMove={handleCanvasMouseMove}
                      onMouseLeave={() => setHoverPos(null)}
                      className="w-full max-h-[60vh] object-contain block cursor-crosshair touch-manipulation"
                    />
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between gap-2.5 bg-ivory-50/80 rounded-xl p-3.5 border border-ivory-200">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-burgundy-900">3. Pipe Route &amp; Branches</h2>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setBranchPickMode((value) => !value);
                            setStageError(null);
                          }}
                          disabled={totalPipeLengthM === 0 || Boolean(pendingCanvasInput)}
                          className={`px-2 py-1 rounded text-[11px] font-bold border transition-colors disabled:opacity-40 ${
                            branchPickMode
                              ? "bg-amber-400 text-stone-950 border-amber-600"
                              : "bg-white text-burgundy-800 border-ivory-300 hover:bg-ivory-100"
                          }`}
                          title="Two clicks: choose an existing pipe connection, then the branch endpoint; enter its length once"
                        >
                          {branchPickMode ? "Select Start..." : "+ Add Branch"}
                        </button>
                        <button
                          type="button"
                          onClick={handleUndo}
                          className="p-1.5 rounded bg-white border border-ivory-300 text-gray-700 hover:bg-gray-50"
                          title="Undo last pipe segment"
                        >
                          <Undo2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={handleClear}
                          className="p-1.5 rounded bg-scarlet-50 border border-scarlet-200 text-scarlet-700 hover:bg-scarlet-100"
                          title="Clear pipe route"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Circular coverage radius follows the selected occupancy profile */}
                    <div className="rounded-lg bg-white border border-ivory-300 p-2.5 text-xs">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                        Hydrant Spacing ({occupancy} occupancy)
                      </span>
                      <span className="font-bold text-burgundy-900 block">
                        About {hydrantSpacingM}m center-to-center
                      </span>
                      <span className="text-[10px] text-gray-500">
                        Pump house is included as a spacing point; its circle is not counted as a hydrant.
                      </span>
                    </div>

                    {/* Drawn Pipe Branches & Segments List */}
                    <div>
                      <span className="text-[11px] font-semibold text-gray-600 block mb-1">
                        Pipe Lines ({branches.length})
                      </span>
                      {totalPipeLengthM === 0 ? (
                        <p className="text-xs text-gray-400 italic bg-white p-2.5 rounded-lg border border-dashed border-ivory-300">
                          Click points on the canvas to route pipe segments toward the end.
                        </p>
                      ) : (
                        <div className="max-h-36 overflow-y-auto space-y-2 pr-1">
                          {branches.map((b, bIdx) => (
                            <div
                              key={bIdx}
                              onClick={() => setActiveBranchIdx(bIdx)}
                              className={`p-2 rounded-lg border text-xs cursor-pointer ${
                                activeBranchIdx === bIdx
                                  ? "bg-white border-burgundy-400"
                                  : "bg-ivory-50 border-ivory-200"
                              }`}
                            >
                              <div className="font-bold text-burgundy-900 mb-1 flex justify-between">
                                <span>{bIdx === 0 ? "Main Line" : `Branch ${bIdx}`}</span>
                                <span className="text-gray-500">
                                  {b.segsM.reduce((a, x) => a + x, 0)}m
                                </span>
                              </div>
                              <div className="space-y-1">
                                {b.segsM.map((d, sIdx) => (
                                  <div key={sIdx} className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] text-gray-600">Seg {sIdx + 1}</span>
                                    <div className="flex items-center gap-1">
                                      <input
                                        type="number"
                                        min={1}
                                        value={d}
                                        onChange={(e) => {
                                          const val = Math.max(1, Number(e.target.value) || 1);
                                          setBranches((prev) =>
                                            prev.map((br, i) =>
                                              i === bIdx
                                                ? {
                                                    ...br,
                                                    segsM: br.segsM.map((item, j) =>
                                                      j === sIdx ? val : item
                                                    ),
                                                  }
                                                : br
                                            )
                                          );
                                        }}
                                        className="w-14 text-right rounded border border-ivory-300 px-1.5 py-0.5 text-[11px] font-mono"
                                      />
                                      <span className="text-[11px] text-gray-500">m</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-white border border-ivory-300 p-2">
                        <span className="text-[10px] text-gray-500 block">Total Pipe Run</span>
                        <span className="text-xs font-bold text-burgundy-900">{totalPipeLengthM.toFixed(1)} m</span>
                      </div>
                      <div className="rounded-lg bg-white border border-ivory-300 p-2">
                        <span className="text-[10px] text-gray-500 block">Circularly Distributed</span>
                        <span className="text-xs font-bold text-scarlet-600">{postCount} Posts</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => goToStep(2)}
                      className="px-3.5 py-2.5 rounded-xl bg-white border border-ivory-300 text-burgundy-900 text-xs font-semibold"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => goToStep(4)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-scarlet-600 hover:bg-scarlet-700 text-white text-xs font-bold shadow-xs transition-colors"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: IS Hydraulics Summary (Auto-Calculated) */}
            {step === 4 && (
              <section className="space-y-5">
                <h2 className="text-lg font-bold text-burgundy-900 flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-scarlet-500" />
                  <span>4. Auto-Calculated Hydraulics &amp; Hydrant Distribution</span>
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-3.5">
                    <span className="text-[11px] font-semibold text-burgundy-700 block">Hydrant Center Spacing</span>
                    <span className="text-lg font-extrabold text-burgundy-900">{hydrantSpacingM} m</span>
                    <span className="text-[10px] text-gray-600 block">Coverage circle radius: {hydrantSpacingM / 2} m</span>
                  </div>
                  <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-3.5">
                    <span className="text-[11px] font-semibold text-burgundy-700 block">Auto Pump Capacity</span>
                    <span className="text-lg font-extrabold text-burgundy-900">{hydraulics.mainFlowLpm} LPM</span>
                    <span className="text-[10px] text-gray-600 block">Head: {hydraulics.totalPumpHeadM} m</span>
                  </div>
                  <div className="rounded-xl bg-ivory-50 border border-ivory-300 p-3.5">
                    <span className="text-[11px] font-semibold text-gray-600 block">Auto Pipe Sizing</span>
                    <span className="text-xs font-bold text-burgundy-900 block mt-0.5">
                      {hydraulics.suctionPipe150NbM}m Suction • {hydraulics.mainHeader100NbM}m Main
                    </span>
                    <span className="text-[11px] text-gray-600">Standard IS Heavy MS</span>
                  </div>
                  <div className="rounded-xl bg-ivory-50 border border-ivory-300 p-3.5">
                    <span className="text-[11px] font-semibold text-gray-600 block">Complete Hydrant Posts</span>
                    <span className="text-lg font-extrabold text-burgundy-900">{postCount} Posts</span>
                    <span className="text-[10px] text-gray-600 block">
                      At {cumulativePostDistancesM.join("m, ")}m
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-ivory-200">
                  <button
                    type="button"
                    onClick={() => goToStep(3)}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-ivory-100 hover:bg-ivory-200 text-burgundy-900 text-sm font-semibold"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStep(5)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-scarlet-600 hover:bg-scarlet-700 text-white text-sm font-bold shadow-xs transition-colors"
                  >
                    <span>Generate Complete Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </section>
            )}

            {/* STEP 5: Complete Quote & PDF Download */}
            {step === 5 && (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base sm:text-lg font-bold text-burgundy-900">
                    5. Complete Hydrant System Quote (NPR)
                  </h2>
                  <span className="text-xs font-semibold text-burgundy-700 bg-burgundy-50 px-3 py-1 rounded-full border border-burgundy-200">
                    {projectName || buildingType} • {postCount} Posts • {hydraulics.mainFlowLpm} LPM @ {hydraulics.totalPumpHeadM}m
                  </span>
                </div>

                <label className="block max-w-md">
                  <span className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Your phone / WhatsApp number (optional)
                  </span>
                  <span className="relative block">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      value={contactPhone}
                      onChange={(event) => setContactPhone(event.target.value)}
                      placeholder="+977 98XXXXXXXX"
                      className="w-full rounded-xl border border-ivory-300 bg-white py-2.5 pl-10 pr-3.5 text-sm"
                    />
                  </span>
                  <span className="mt-1 block text-[11px] text-gray-500">
                    Included only in the WhatsApp draft if you choose to open it.
                  </span>
                </label>

                <div className="overflow-x-auto max-h-[38vh] overflow-y-auto border border-ivory-200 rounded-xl bg-white/90">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="sticky top-0 bg-ivory-50 z-10">
                      <tr className="border-b border-ivory-300 text-burgundy-900">
                        <th className="py-2 px-3 font-bold">Particular</th>
                        <th className="py-2 px-3 font-bold">Unit</th>
                        <th className="py-2 px-3 font-bold text-right">Qty</th>
                        <th className="py-2 px-3 font-bold text-right">Rate (NPR)</th>
                        <th className="py-2 px-3 font-bold text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ivory-200">
                      {boqCalculation.rows.map((row) => (
                        <tr key={row.key}>
                          <td className="py-1.5 px-3 text-gray-800">{row.desc}</td>
                          <td className="py-1.5 px-3 text-gray-500">{row.unit}</td>
                          <td className="py-1.5 px-3 text-right font-mono">{row.qty}</td>
                          <td className="py-1.5 px-3 text-right font-mono text-gray-700">
                            {fmtNpr(row.rate)}
                          </td>
                          <td className="py-1.5 px-3 text-right font-mono font-semibold text-burgundy-900">
                            {fmtNpr(row.amount)}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-ivory-50/80 font-semibold">
                        <td colSpan={4} className="py-1.5 px-3 text-gray-700">Supply &amp; Installation Subtotal</td>
                        <td className="py-1.5 px-3 text-right font-mono">{fmtNpr(boqCalculation.subtotal)}</td>
                      </tr>
                      {boqCalculation.locationAdj > 0 && (
                        <tr>
                          <td colSpan={4} className="py-1.5 px-3 text-gray-600">Outstation Logistics (+6%)</td>
                          <td className="py-1.5 px-3 text-right font-mono">{fmtNpr(boqCalculation.locationAdj)}</td>
                        </tr>
                      )}
                      <tr>
                        <td colSpan={4} className="py-1.5 px-3 text-gray-600">VAT ({VAT_PCT}%)</td>
                        <td className="py-1.5 px-3 text-right font-mono">{fmtNpr(boqCalculation.vat)}</td>
                      </tr>
                      <tr className="border-t-2 border-burgundy-700 bg-burgundy-50 font-extrabold text-burgundy-900">
                        <td colSpan={4} className="py-2 px-3">Total Including VAT</td>
                        <td className="py-2 px-3 text-right font-mono">{fmtNpr(boqCalculation.total)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-burgundy-700">
                      Estimated Budget Range (incl. VAT, ±{RANGE_PCT}%)
                    </p>
                    <p className="text-xl font-extrabold text-burgundy-900 mt-0.5">
                      NPR {fmtNpr(boqCalculation.rangeLow)} – {fmtNpr(boqCalculation.rangeHigh)}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-burgundy-900 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={reviewed}
                        onChange={(e) => setReviewed(e.target.checked)}
                        className="h-4 w-4 rounded text-burgundy-600"
                      />
                      <span>I acknowledge this is a preliminary estimate</span>
                    </label>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={!reviewed}
                        onClick={handleDownloadPdf}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-scarlet-600 hover:bg-scarlet-700 text-white text-xs font-bold disabled:opacity-45 transition-colors"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>Download PDF</span>
                      </button>
                      <button
                        type="button"
                        disabled={!reviewed}
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-burgundy-700 hover:bg-burgundy-800 text-white text-xs font-semibold disabled:opacity-45 transition-colors"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Print</span>
                      </button>
                      <button
                        type="button"
                        disabled={!reviewed}
                        onClick={handleDownloadCsv}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-ivory-300 hover:bg-ivory-100 text-burgundy-900 text-xs font-semibold disabled:opacity-45 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download CSV</span>
                      </button>
                      <a
                        href={`https://wa.me/9779766866032?text=${whatsappSummary}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Send hydrant estimate to BolteK on WhatsApp"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Send estimate to BolteK</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex justify-start">
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-ivory-100 hover:bg-ivory-200 text-burgundy-900 text-xs font-semibold"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Project Info</span>
                  </button>
                </div>
              </section>
            )}
          </div>

          <p className="relative z-10 mt-3 pt-2.5 border-t border-ivory-200 text-[11px] text-gray-500 leading-snug">
            {DISCLAIMER_TEXT}
          </p>
        </div>
      </main>
    </ToolModal>
  );
}
