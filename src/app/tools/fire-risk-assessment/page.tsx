"use client";

import { useCallback, useState } from "react";
import { jsPDF } from "jspdf";
import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  FileDown,
  MessageCircle,
  Plus,
  Trash2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolModal from "@/components/ToolModal";
import RelatedResources from "@/components/RelatedResources";

type Answer = "" | "yes" | "no" | "na";
type TabId =
  | "premises"
  | "hazards"
  | "people"
  | "evaluate"
  | "plan"
  | "review"
  | "actions";

interface Question {
  id: string;
  prompt: string;
  na?: boolean;
}

interface ChecklistGroup {
  id: string;
  title: string;
  tab: TabId;
  questions: Question[];
}

interface PremisesDetails {
  clientName: string;
  responsiblePerson: string;
  premisesAddress: string;
  assessor: string;
  assessmentDate: string;
  premisesUse: string;
  floorCount: string;
  construction: string;
  maxOccupants: string;
  employeesVisitors: string;
  staircases: string;
  exitDetails: string;
  atRiskDetails: string;
  previousReviewDate: string;
  nextReviewDate: string;
}

interface ActionItem {
  id: string;
  questionId?: string;
  deficiency: string;
  proposedAction: string;
  timescale: string;
  responsible: string;
}

const TABS: { id: TabId; label: string }[] = [
  { id: "premises", label: "Premises" },
  { id: "hazards", label: "1. Hazards" },
  { id: "people", label: "2. People" },
  { id: "evaluate", label: "3. Evaluate & act" },
  { id: "plan", label: "4. Record & train" },
  { id: "review", label: "5. Review" },
  { id: "actions", label: "Action plan & PDF" },
];

const CHECKLIST_GROUPS: ChecklistGroup[] = [
  {
    id: "electrical",
    title: "Electrical installations and equipment",
    tab: "hazards",
    questions: [
      { id: "electrical-fixed", prompt: "Are fixed electrical installations periodically inspected and tested (at least every five years)?" },
      { id: "electrical-appliances", prompt: "Are electrical equipment and appliances periodically inspected and tested?", na: true },
      { id: "electrical-leads", prompt: "Is the use of trailing leads and adaptors avoided where possible?", na: true },
    ],
  },
  {
    id: "smoking",
    title: "Smoking",
    tab: "hazards",
    questions: [
      { id: "smoking-controls", prompt: "Are adequate measures in place to stop people smoking on the premises?" },
      { id: "smoking-signs", prompt: "Are 'No smoking' signs provided?" },
      { id: "smoking-outside", prompt: "Are suitable arrangements in place for people who wish to smoke outside the premises?", na: true },
    ],
  },
  {
    id: "arson",
    title: "Arson and security",
    tab: "hazards",
    questions: [
      { id: "arson-security", prompt: "Are the premises adequately secured to prevent unauthorised access?" },
      { id: "arson-waste", prompt: "Are combustible materials, waste and refuse bins stored safely clear of the premises or in purpose-built compounds/rooms?", na: true },
    ],
  },
  {
    id: "heating",
    title: "Heating systems and portable heaters",
    tab: "hazards",
    questions: [
      { id: "heating-fixed", prompt: "Are fixed heating systems subject to periodic maintenance?", na: true },
      { id: "heating-portable", prompt: "Are portable heaters periodically inspected and used safely?", na: true },
    ],
  },
  {
    id: "cooking",
    title: "Cooking",
    tab: "hazards",
    questions: [
      { id: "cooking-controls", prompt: "Are adequate measures taken to prevent fires from cooking?", na: true },
      { id: "cooking-cleaning", prompt: "Are cooking filters and ductwork subject to regular cleaning?", na: true },
    ],
  },
  {
    id: "housekeeping",
    title: "Housekeeping and contractors",
    tab: "hazards",
    questions: [
      { id: "housekeeping-standard", prompt: "Is the standard of housekeeping adequate to avoid the accumulation of combustible materials and waste?" },
      { id: "housekeeping-separation", prompt: "Are combustible materials kept separate from ignition and heat sources?" },
      { id: "housekeeping-contractors", prompt: "Are contractors who work on the premises competent and qualified?" },
    ],
  },
  {
    id: "substances",
    title: "Dangerous substances and other hazards",
    tab: "hazards",
    questions: [
      { id: "substances-controls", prompt: "Are suitable measures in place to address fire hazards associated with the use and storage of dangerous substances?", na: true },
      { id: "other-hazards", prompt: "Are there any other significant fire hazards in the premises?" },
    ],
  },
  {
    id: "escape",
    title: "Means of escape",
    tab: "evaluate",
    questions: [
      { id: "escape-clear", prompt: "Are all escape routes kept clear of obstructions so people can escape safely?" },
      { id: "escape-exits", prompt: "Are all fire exits easily and immediately openable?" },
      { id: "escape-distance", prompt: "Have travel distances to safety been considered reasonable?" },
      { id: "escape-inner-rooms", prompt: "Are suitable precautions in place for all inner rooms?", na: true },
      { id: "escape-stairs", prompt: "Is adequate fire protection provided to stairways, including self-closing, fire-resisting doors?", na: true },
      { id: "escape-disabled", prompt: "Are reasonable arrangements in place for the safe evacuation of disabled people on the premises?", na: true },
    ],
  },
  {
    id: "warning",
    title: "Warning in case of fire",
    tab: "evaluate",
    questions: [
      { id: "warning-alarm", prompt: "Is there a suitable electrical fire alarm system?", na: true },
      { id: "warning-detection", prompt: "Are automatic smoke/heat detectors provided, with adequate extent and coverage?", na: true },
    ],
  },
  {
    id: "extinguishers",
    title: "Manual fire extinguishers",
    tab: "evaluate",
    questions: [
      { id: "extinguishers-provision", prompt: "Is there reasonable provision of fire extinguishers in suitable locations?", na: true },
    ],
  },
  {
    id: "lighting",
    title: "Emergency escape lighting",
    tab: "evaluate",
    questions: [
      { id: "lighting-provision", prompt: "Is there a reasonable standard of emergency escape lighting for escape routes and areas without natural lighting?", na: true },
    ],
  },
  {
    id: "signs",
    title: "Fire safety signs and notices",
    tab: "evaluate",
    questions: [
      { id: "signs-exit", prompt: "Is there a reasonable standard of fire exit signage and fire safety signs?", na: true },
      { id: "signs-notices", prompt: "Are general fire notices explaining what to do in a fire provided in prominent locations?" },
    ],
  },
  {
    id: "management",
    title: "Management of fire safety",
    tab: "plan",
    questions: [
      { id: "management-appointed", prompt: "Has someone been appointed to manage fire safety?" },
      { id: "management-procedures", prompt: "Are fire procedures appropriate and properly documented?" },
      { id: "management-training", prompt: "Are all employees regularly instructed and trained on the action to take in a fire?" },
      { id: "management-drills", prompt: "Have staff completed fire drills and is their fire safety training up to date?" },
      { id: "management-temporary-staff", prompt: "Have temporary staff been included in fire safety information and training?" },
      { id: "management-wardens", prompt: "Are employees with additional fire safety responsibilities given suitable additional training?", na: true },
      { id: "management-call-service", prompt: "Is it clear who will call the fire and rescue service in an emergency?" },
      { id: "management-small-fire", prompt: "Are people trained and instructed on whether it is safe to tackle a small fire and prevent it spreading?" },
      { id: "management-daily-checks", prompt: "Are daily checks carried out to ensure exit routes are clear and fire exits remain openable?" },
      { id: "management-maintenance", prompt: "Are all fire safety provisions maintained and kept in working order?" },
      { id: "management-lighting-tests", prompt: "Are monthly and annual testing routines in place for emergency escape lighting?", na: true },
      { id: "management-alarm-tests", prompt: "Are weekly testing, maintenance and servicing routines in place for the fire alarm and automatic detectors?", na: true },
      { id: "management-extinguisher-service", prompt: "Are fire extinguishers subject to annual maintenance?", na: true },
      { id: "management-records", prompt: "Are records of testing and maintenance kept?" },
    ],
  },
  {
    id: "review",
    title: "Review triggers",
    tab: "review",
    questions: [
      { id: "review-changes", prompt: "Have risks or hazards changed, or have significant changes been made to the building since the last assessment?" },
      { id: "review-incident", prompt: "Has there been a fire or near miss since the last assessment?" },
      { id: "review-stock", prompt: "Have stock levels changed significantly since the last assessment?" },
      { id: "review-substances", prompt: "Have chemicals or other dangerous substances started to be stored since the last assessment?" },
    ],
  },
];

const INITIAL_DETAILS: PremisesDetails = {
  clientName: "",
  responsiblePerson: "",
  premisesAddress: "",
  assessor: "",
  assessmentDate: "",
  premisesUse: "",
  floorCount: "",
  construction: "",
  maxOccupants: "",
  employeesVisitors: "",
  staircases: "",
  exitDetails: "",
  atRiskDetails: "",
  previousReviewDate: "",
  nextReviewDate: "",
};

const TOTAL_QUESTIONS = CHECKLIST_GROUPS.reduce(
  (total, group) => total + group.questions.length,
  0
);

async function loadLogoDataUrl(): Promise<string> {
  const response = await fetch("/logo.png");
  if (!response.ok) {
    throw new Error("BolteK logo could not be loaded for the PDF.");
  }
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("BolteK logo could not be converted for the PDF."));
    };
    reader.onerror = () => reject(new Error("BolteK logo could not be read for the PDF."));
    reader.readAsDataURL(blob);
  });
}

export default function FireRiskAssessmentPage() {
  const [activeTab, setActiveTab] = useState<TabId>("premises");
  const [details, setDetails] = useState<PremisesDetails>(INITIAL_DETAILS);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [actions, setActions] = useState<ActionItem[]>([]);
  const [downloadError, setDownloadError] = useState("");
  const [toolOpen, setToolOpen] = useState(false);
  const closeTool = useCallback(() => setToolOpen(false), []);

  const allQuestions = CHECKLIST_GROUPS.flatMap((group) => group.questions);
  const yesCount = allQuestions.filter((question) => answers[question.id] === "yes").length;
  const noCount = allQuestions.filter((question) => answers[question.id] === "no").length;
  const naCount = allQuestions.filter((question) => answers[question.id] === "na").length;
  const answeredCount = yesCount + noCount + naCount;
  const actionItems = actions.filter(
    (item) => !item.questionId || answers[item.questionId] === "no"
  );
  const activeTabIndex = TABS.findIndex((tab) => tab.id === activeTab);

  const updateDetail = (field: keyof PremisesDetails, value: string) => {
    setDetails((current) => ({ ...current, [field]: value }));
  };

  const updateAnswer = (question: Question, answer: Answer) => {
    setAnswers((current) => ({ ...current, [question.id]: answer }));
    if (answer === "no") {
      setActions((current) =>
        current.some((item) => item.id === question.id)
          ? current
          : [
              ...current,
              {
                id: question.id,
                questionId: question.id,
                deficiency: question.prompt,
                proposedAction: "",
                timescale: "",
                responsible: "",
              },
            ]
      );
    }
  };

  const updateAction = (id: string, field: keyof ActionItem, value: string) => {
    setActions((current) =>
      current.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const addAction = () => {
    setActions((current) => [
      ...current,
      {
        id: `custom-${Date.now()}-${current.length}`,
        deficiency: "",
        proposedAction: "",
        timescale: "",
        responsible: "",
      },
    ]);
  };

  const downloadPdf = async () => {
    setDownloadError("");
    try {
      const doc = new jsPDF({ unit: "mm", format: "a4" });
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const logo = await loadLogoDataUrl();

      const drawHeader = () => {
        doc.setFillColor(255, 255, 255);
        doc.rect(0, 0, pageWidth, 25, "F");
        doc.addImage(logo, "PNG", 12, 3, 22, 20);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.setTextColor(107, 23, 36);
        doc.text("BolteK Enterprise Pvt. Ltd.", pageWidth - 12, 10, { align: "right" });
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(80, 80, 80);
        doc.text("FIRE SAFETY RISK ASSESSMENT", pageWidth - 12, 16, { align: "right" });
        doc.setDrawColor(107, 23, 36);
        doc.setLineWidth(0.6);
        doc.line(12, 25, pageWidth - 12, 25);
      };

      drawHeader();
      let y = 33;
      const ensureSpace = (height: number) => {
        if (y + height > pageHeight - 17) {
          doc.addPage();
          drawHeader();
          y = 32;
        }
      };
      const writeWrapped = (
        text: string,
        options: { x?: number; width?: number; fontSize?: number; bold?: boolean; color?: [number, number, number] } = {}
      ) => {
        const x = options.x ?? 14;
        const width = options.width ?? pageWidth - 28;
        const fontSize = options.fontSize ?? 8.5;
        const lineHeight = fontSize * 0.5;
        doc.setFont("helvetica", options.bold ? "bold" : "normal");
        doc.setFontSize(fontSize);
        doc.setTextColor(...(options.color ?? [35, 35, 35]));
        const lines = doc.splitTextToSize(text || "-", width) as string[];
        lines.forEach((line) => {
          ensureSpace(lineHeight + 1);
          doc.setFont("helvetica", options.bold ? "bold" : "normal");
          doc.setFontSize(fontSize);
          doc.setTextColor(...(options.color ?? [35, 35, 35]));
          doc.text(line, x, y);
          y += lineHeight;
        });
      };
      const drawSectionTitle = (title: string) => {
        ensureSpace(15);
        doc.setFillColor(107, 23, 36);
        doc.roundedRect(14, y, pageWidth - 28, 8, 1, 1, "F");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.setTextColor(255, 255, 255);
        doc.text(title, 17, y + 5.5);
        y += 12;
      };

      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.setTextColor(35, 35, 35);
      doc.text("Fire safety risk assessment", 14, y);
      y += 10;
      writeWrapped("Site inspection checklist and action plan", { fontSize: 10, color: [90, 90, 90] });
      y += 4;

      drawSectionTitle("Assessment summary");
      const summaryFields: [string, string][] = [
        ["Client / organisation", details.clientName],
        ["Responsible person", details.responsiblePerson],
        ["Premises address", details.premisesAddress],
        ["Assessor", details.assessor],
        ["Assessment date", details.assessmentDate],
        ["Use of premises", details.premisesUse],
        ["Number of floors", details.floorCount],
        ["Construction", details.construction],
        ["Maximum employees / visitors", details.maxOccupants],
        ["Employees / visitors present", details.employeesVisitors],
        ["Staircases", details.staircases],
        ["Exit details", details.exitDetails],
        ["People who may need additional assistance", details.atRiskDetails],
        ["Previous review date", details.previousReviewDate],
        ["Next review date", details.nextReviewDate],
      ];
      summaryFields.forEach(([label, value]) => {
        ensureSpace(11);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.5);
        doc.setTextColor(107, 23, 36);
        doc.text(label, 14, y);
        y += 4.5;
        writeWrapped(value || "Not recorded", { x: 14, width: pageWidth - 28, fontSize: 9 });
        y += 2;
      });

      drawSectionTitle("Assessment findings");
      writeWrapped(
        `${answeredCount} of ${TOTAL_QUESTIONS} checklist questions answered | Yes: ${yesCount} | No / action required: ${noCount} | N/A: ${naCount}`,
        { fontSize: 9, bold: true, color: [107, 23, 36] }
      );
      y += 4;

      const reportSteps: { tab: TabId; title: string }[] = [
        { tab: "hazards", title: "Step 1 - Fire hazards" },
        { tab: "people", title: "Step 2 - People at risk" },
        { tab: "evaluate", title: "Step 3 - Evaluate and act" },
        { tab: "plan", title: "Step 4 - Record, plan and train" },
        { tab: "review", title: "Step 5 - Review" },
      ];
      reportSteps.forEach((step) => {
        drawSectionTitle(step.title);
        if (step.tab === "hazards" && notes.hazardOverview?.trim()) {
          writeWrapped(`Identified ignition sources and combustible materials: ${notes.hazardOverview.trim()}`, {
            fontSize: 9,
          });
          y += 3;
        }
        if (step.tab === "people") {
          writeWrapped(
            "Consider everyone in the premises, including night staff, visitors unfamiliar with the building, children, older people, disabled people and lone workers.",
            { fontSize: 9, color: [80, 80, 80] }
          );
          if (notes.people?.trim()) {
            writeWrapped(`Inspection details: ${notes.people.trim()}`, { fontSize: 9 });
            y += 3;
          }
        }

        CHECKLIST_GROUPS.filter((group) => group.tab === step.tab).forEach((group) => {
          drawSectionTitle(group.title);
          group.questions.forEach((question) => {
            const answer = answers[question.id] || "Not answered";
            ensureSpace(13);
            writeWrapped(question.prompt, { fontSize: 9, bold: true });
            const answerLabel =
              answer === "yes" ? "YES" : answer === "no" ? "NO - ACTION REQUIRED" : answer === "na" ? "N/A" : "NOT ANSWERED";
            writeWrapped(`Finding: ${answerLabel}`, {
              x: 18,
              width: pageWidth - 32,
              fontSize: 8.5,
              bold: true,
              color: answer === "no" ? [170, 35, 25] : answer === "yes" ? [35, 115, 65] : [90, 90, 90],
            });
            ensureSpace(4);
            doc.setDrawColor(230, 225, 220);
            doc.setLineWidth(0.25);
            doc.line(18, y + 1, pageWidth - 14, y + 1);
            y += 5;
          });
          const groupNote = notes[group.id]?.trim();
          if (groupNote) {
            writeWrapped(`Inspection notes: ${groupNote}`, { fontSize: 9 });
            y += 3;
          }
        });
      });

      drawSectionTitle("Action plan");
      writeWrapped(
        "Record the deficiency, proposed corrective action, timescale and person responsible. Prioritise actions according to the site findings.",
        { fontSize: 9 }
      );
      if (actionItems.length === 0) {
        writeWrapped("No action items have been recorded.", { fontSize: 9 });
      } else {
        actionItems.forEach((item, index) => {
          ensureSpace(24);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(9);
          doc.setTextColor(107, 23, 36);
          doc.text(`Item ${index + 1}`, 14, y);
          y += 5;
          writeWrapped(`Deficiency: ${item.deficiency || "Not specified"}`, { x: 18, width: pageWidth - 32, fontSize: 8.5 });
          writeWrapped(`Proposed action: ${item.proposedAction || "Not recorded"}`, { x: 18, width: pageWidth - 32, fontSize: 8.5 });
          writeWrapped(`Timescale: ${item.timescale || "Not recorded"} | Person responsible: ${item.responsible || "Not recorded"}`, {
            x: 18,
            width: pageWidth - 32,
            fontSize: 8.5,
          });
          y += 4;
        });
      }

      drawSectionTitle("Assessment and review record");
      writeWrapped(`Assessor: ${details.assessor || "Not recorded"}`, { fontSize: 9 });
      writeWrapped(`Assessment date: ${details.assessmentDate || "Not recorded"}`, { fontSize: 9 });
      writeWrapped(`Previous review date: ${details.previousReviewDate || "Not recorded"}`, { fontSize: 9 });
      writeWrapped(`Next review date: ${details.nextReviewDate || "Not recorded"}`, { fontSize: 9 });
      writeWrapped(
        "Review this assessment regularly and whenever significant changes, a fire or near miss, changed stock levels, or new dangerous substances may affect fire risk.",
        { fontSize: 8.5 }
      );
      ensureSpace(18);
      drawSectionTitle("Checklist source and scope");
      writeWrapped(
        "Adapted from the Ministry of Housing, Communities and Local Government (UK), Fire safety risk assessment: 5-step checklist, updated 20 January 2025. Licensed under the Open Government Licence v3.0 except third-party material. The source applies to England; this report is a screening record, not Nepal compliance approval. Source: gov.uk/government/publications/fire-safety-risk-assessment-5-step-checklist.",
        { fontSize: 7.5 }
      );

      const pageCount = doc.getNumberOfPages();
      for (let page = 1; page <= pageCount; page += 1) {
        doc.setPage(page);
        doc.setDrawColor(210, 200, 195);
        doc.setLineWidth(0.3);
        doc.line(12, pageHeight - 12, pageWidth - 12, pageHeight - 12);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7);
        doc.setTextColor(100, 100, 100);
        doc.text("Fire risk assessment | BolteK Enterprise Pvt. Ltd.", 12, pageHeight - 7);
        doc.text(`Page ${page} of ${pageCount}`, pageWidth - 12, pageHeight - 7, { align: "right" });
      }

      const fileBase =
        details.clientName.trim().replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() ||
        "fire-risk-assessment";
      doc.save(`${fileBase}-fire-risk-assessment.pdf`);
    } catch (error) {
      setDownloadError(
        error instanceof Error ? error.message : "The PDF could not be generated. Please try again."
      );
    }
  };

  const renderQuestion = (question: Question) => {
    const currentAnswer = answers[question.id] || "";
    const options: { value: Answer; label: string }[] = [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
      ...(question.na ? [{ value: "na" as Answer, label: "N/A" }] : []),
    ];

    return (
      <div key={question.id} className="rounded-xl border border-ivory-200 p-4">
        <p className="text-sm font-medium leading-relaxed text-gray-800">{question.prompt}</p>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={question.prompt}>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={currentAnswer === option.value}
              onClick={() => updateAnswer(question, option.value)}
              className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                currentAnswer === option.value
                  ? option.value === "no"
                    ? "border-scarlet-500 bg-scarlet-50 text-scarlet-700"
                    : "border-burgundy-600 bg-burgundy-50 text-burgundy-800"
                  : "border-ivory-300 bg-white text-gray-600 hover:bg-ivory-50"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderTextField = (
    label: string,
    field: keyof PremisesDetails,
    placeholder = "",
    multiline = false
  ) => (
    <label key={field} className="block">
      <span className="mb-1.5 block text-xs font-semibold text-gray-600">{label}</span>
      {multiline ? (
        <textarea
          value={details[field]}
          onChange={(event) => updateDetail(field, event.target.value)}
          placeholder={placeholder}
          rows={3}
          className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-burgundy-500"
        />
      ) : (
        <input
          type={field.toLowerCase().includes("date") ? "date" : "text"}
          value={details[field]}
          onChange={(event) => updateDetail(field, event.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-burgundy-500"
        />
      )}
    </label>
  );

  const currentTab = TABS[activeTabIndex];
  const inspectionMessage = encodeURIComponent([
    "Hello BolteK, I would like to request a fire safety site inspection.",
    `Organisation: ${details.clientName || "Not provided"}`,
    `Premises: ${details.premisesAddress || "Not provided"}`,
    `Assessment date: ${details.assessmentDate || "Not provided"}`,
    `Checklist: ${answeredCount}/${TOTAL_QUESTIONS} answered; ${noCount} items marked No.`,
    "I have reviewed these details and am choosing to send them to BolteK.",
  ].join("\n"));
  const inspectionUrl = `https://wa.me/9779766866032?text=${inspectionMessage}`;

  if (!toolOpen) {
    return (
      <div className="min-h-screen bg-ivory-100">
        <Navbar />
        <main className="pt-32 pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <header className="max-w-3xl">
              <span className="mb-4 inline-block rounded-full border border-burgundy-200 bg-burgundy-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-burgundy-700">
                Free Building Safety Tool
              </span>
              <h1 className="text-4xl font-bold tracking-tight text-burgundy-900 sm:text-5xl">
                Fire Risk Assessment Checklist &amp; PDF Report
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-gray-700">
                A practical fire-safety screening checklist for building owners, tenants, facility managers, and safety teams in Nepal. Record site details, review hazards, assign actions, and create a PDF summary.
              </p>
              <button
                type="button"
                onClick={() => setToolOpen(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-burgundy-700 px-6 py-3 font-semibold text-white hover:bg-burgundy-800"
              >
                Start the assessment <ArrowRight className="h-4 w-4" />
              </button>
            </header>

            <section className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className="rounded-2xl border border-ivory-300 bg-white p-6">
                <h2 className="text-xl font-bold text-burgundy-900">What the checklist covers</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  The assessment has {TOTAL_QUESTIONS} checks across seven screens: premises, fire hazards, people at risk, evaluation and action, recording and training, review, and the final action plan/PDF. The five report steps map to screens 2–6; the premises screen records context and the final screen compiles the action plan.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">
                  Checklist source: the UK Ministry of Housing, Communities and Local Government’s{" "}
                  <a
                    href="https://www.gov.uk/government/publications/fire-safety-risk-assessment-5-step-checklist"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-burgundy-700 underline"
                  >
                    Fire safety risk assessment: 5-step checklist
                  </a>
                  , licensed under the{" "}
                  <a
                    href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-burgundy-700 underline"
                  >
                    Open Government Licence v3.0
                  </a>{" "}
                  except third-party material. The source applies to England; this adaptation is for initial screening only, not Nepal compliance approval. Confirm requirements against NBC 107 and local authority guidance.
                </p>
              </div>
              <div className="rounded-2xl border border-ivory-300 bg-white p-6">
                <h2 className="text-xl font-bold text-burgundy-900">Who is it for?</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  Owners, tenants, and building teams can use the plain-language questions to spot issues such as blocked exits, unsafe storage, missing alarms, and overdue maintenance. A competent fire-safety professional should verify findings and decide what corrective work is needed.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">
                  Allow time to walk through the premises and record observations. The tool does not submit answers to a BolteK backend or persist them; they remain in this browser session. The PDF is generated on your device. The inspection request includes selected details only when you choose to open WhatsApp, where you can review the draft before sending it.
                </p>
              </div>
            </section>

            <section className="mt-12 rounded-2xl border border-ivory-300 bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-burgundy-900">Fire risk assessment FAQs</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div>
                  <h3 className="font-bold text-burgundy-900">Is this an official fire inspection?</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">No. It is an initial screening and record-keeping aid, not an authority approval, engineering certification, or replacement for an on-site professional assessment.</p>
                </div>
                <div>
                  <h3 className="font-bold text-burgundy-900">How do seven screens relate to five report steps?</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">Premises captures site context; screens 2–6 cover hazards, people, evaluation, recording/planning, and review; screen 7 gathers the action plan and PDF output.</p>
                </div>
                <div>
                  <h3 className="font-bold text-burgundy-900">Is the information saved or shared?</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">The tool does not submit answers to a BolteK backend or persist them. They stay in the current browser session unless you choose to open the WhatsApp inspection request.</p>
                </div>
                <div>
                  <h3 className="font-bold text-burgundy-900">Can a property owner or tenant use it?</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">Yes. The questions are written for both building teams and non-specialists. Ask a qualified professional or local authority to confirm technical and code requirements.</p>
                </div>
              </div>
            </section>
            <RelatedResources
              context="fire risk assessment NBC 107 audit building code compliance"
              currentKind="tool"
            />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <ToolModal title="Fire Risk Assessment" onClose={closeTool}>
      <main className="mx-auto max-w-5xl px-4 py-5 sm:px-6 sm:py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ivory-300 bg-ivory-50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy-100 text-burgundy-700">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-burgundy-900">Seven-section fire risk assessment</p>
            <p className="text-xs text-gray-600">
              {answeredCount} / {TOTAL_QUESTIONS} checklist items complete
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
            Yes {yesCount}
          </span>
          <span className="rounded-full border border-scarlet-200 bg-scarlet-50 px-3 py-1 text-scarlet-800">
            No {noCount}
          </span>
          <span className="rounded-full border border-ivory-300 bg-white px-3 py-1 text-gray-600">
            N/A {naCount}
          </span>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Fire risk assessment sections"
        className="mb-5 grid grid-cols-2 gap-1 rounded-xl border border-ivory-300 bg-white p-1 sm:grid-cols-4 lg:grid-cols-7"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            id={`fire-risk-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`fire-risk-panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full min-w-0 rounded-lg px-2 py-2.5 text-center text-xs leading-tight font-bold transition-colors ${
              activeTab === tab.id
                ? "bg-burgundy-700 text-white shadow-xs"
                : "text-gray-600 hover:bg-ivory-100 hover:text-burgundy-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <section
        id={`fire-risk-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`fire-risk-tab-${activeTab}`}
        className="min-h-[360px]"
      >
        {activeTab === "premises" && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-bold text-burgundy-900">Premises and assessment details</h2>
              <p className="mt-1 text-sm text-gray-600">
                Record the responsible person, assessor and key building information before the site inspection.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {renderTextField("Client / organisation", "clientName", "e.g. Example Hotel")}
              {renderTextField("Responsible person / employer", "responsiblePerson", "Person having control of the premises")}
              {renderTextField("Address of premises", "premisesAddress", "Full site address")}
              {renderTextField("Assessor", "assessor", "Name of person completing the assessment")}
              {renderTextField("Date of assessment", "assessmentDate")}
              {renderTextField("Use of premises", "premisesUse", "e.g. office, school, hotel, warehouse")}
              {renderTextField("Number of floors", "floorCount", "Include basement levels")}
              {renderTextField("Construction", "construction", "Main construction type / notable features")}
              {renderTextField("Maximum employees / visitors", "maxOccupants", "Maximum people expected on site")}
              {renderTextField("Employees / visitors present", "employeesVisitors", "Typical or maximum number during inspection")}
              {renderTextField("Number of staircases", "staircases")}
              {renderTextField("Number and location of exits", "exitDetails", "Describe exits and final discharge points", true)}
              {renderTextField("People who may need additional assistance", "atRiskDetails", "Children, older people, disabled people, lone workers, night staff or people unfamiliar with the premises", true)}
            </div>
          </div>
        )}

        {activeTab === "people" && (
          <div className="mb-5 space-y-3">
            <div className="rounded-xl border border-burgundy-200 bg-burgundy-50 p-4">
              <h2 className="text-sm font-bold text-burgundy-900">People at risk</h2>
              <p className="mt-1 text-sm leading-relaxed text-gray-700">
                Everyone may be at risk from fire. Consider night staff, visitors and customers unfamiliar with the premises, children, older people, disabled people and lone workers.
              </p>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-gray-600">
                Who could be at risk, and who could be especially at risk?
              </span>
              <textarea
                value={notes.people || ""}
                onChange={(event) =>
                  setNotes((current) => ({ ...current, people: event.target.value }))
                }
                rows={4}
                placeholder="Record relevant people, their locations and any assistance or evacuation arrangements needed"
                className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-burgundy-500"
              />
            </label>
          </div>
        )}

        {activeTab === "hazards" && (
          <label className="mb-6 block">
            <span className="mb-1.5 block text-sm font-bold text-burgundy-900">
              Identified ignition sources, combustible materials and how a fire could start
            </span>
            <textarea
              value={notes.hazardOverview || ""}
              onChange={(event) =>
                setNotes((current) => ({ ...current, hazardOverview: event.target.value }))
              }
              rows={4}
              placeholder="Record what could start a fire, what could burn, where hazards are located and the controls already in place"
              className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-burgundy-500"
            />
          </label>
        )}

        {CHECKLIST_GROUPS.filter((group) => group.tab === activeTab).map((group) => (
          <div key={group.id} className="mb-6 space-y-3">
            <div>
              <h2 className="text-base font-bold text-burgundy-900">{group.title}</h2>
              {activeTab === "hazards" && group.id === "electrical" && (
                <p className="mt-1 text-xs text-gray-600">
                  Consider ignition sources and combustible materials including electrical equipment, cooking, smoking, heating, housekeeping, contractors and arson.
                </p>
              )}
            </div>
            {group.questions.map(renderQuestion)}
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-gray-600">
                {group.id === "substances"
                  ? "Describe any other significant hazards and existing controls"
                  : "Inspection notes / brief details"}
              </span>
              <textarea
                value={notes[group.id] || ""}
                onChange={(event) =>
                  setNotes((current) => ({ ...current, [group.id]: event.target.value }))
                }
                rows={3}
                placeholder="Add locations, observations, existing control measures or other relevant details"
                className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-burgundy-500"
              />
            </label>
          </div>
        ))}

        {activeTab === "review" && (
          <div className="mb-5 grid gap-4 sm:grid-cols-2">
            {renderTextField("Previous review date", "previousReviewDate")}
            {renderTextField("Next planned review date", "nextReviewDate")}
            <p className="sm:col-span-2 rounded-xl border border-ivory-200 bg-ivory-50 p-4 text-sm leading-relaxed text-gray-700">
              Keep this assessment under regular review and update it when hazards or risks change. Review after significant building changes, a fire or near miss, significant stock changes, or the introduction of chemicals or other dangerous substances.
            </p>
          </div>
        )}

        {activeTab === "actions" && (
          <div className="space-y-5">
            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
              <h2 className="text-lg font-bold text-burgundy-900">Action plan</h2>
              <p className="mt-1 text-sm text-gray-600">
                Every checklist item marked No is included below. Record the proposed corrective action, timescale and person responsible.
              </p>
            </div>
            {noCount > 0 && (
              <div className="rounded-lg border border-scarlet-200 bg-scarlet-50 px-4 py-3 text-sm text-scarlet-800">
                {noCount} checklist item{noCount === 1 ? "" : "s"} marked No require{noCount === 1 ? "s" : ""} action.
              </div>
            )}
            {actionItems.length === 0 && (
              <div className="rounded-xl border border-dashed border-ivory-400 p-6 text-center text-sm text-gray-600">
                No action items yet. Mark a checklist item No, or add an action below.
              </div>
            )}
            {actionItems.map((item, index) => (
              <div key={item.id} className="rounded-xl border border-ivory-300 p-4">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <p className="text-sm font-bold text-burgundy-900">Action {index + 1}</p>
                  {!item.questionId && (
                    <button
                      type="button"
                      onClick={() => setActions((current) => current.filter((entry) => entry.id !== item.id))}
                      className="rounded-lg p-1.5 text-gray-500 hover:bg-scarlet-50 hover:text-scarlet-700"
                      aria-label={`Remove action ${index + 1}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-xs font-semibold text-gray-600">Deficiency / hazard</span>
                    <textarea
                      rows={2}
                      value={item.deficiency}
                      onChange={(event) => updateAction(item.id, "deficiency", event.target.value)}
                      placeholder="Describe the issue to rectify"
                      className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-burgundy-500"
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-xs font-semibold text-gray-600">Proposed action</span>
                    <textarea
                      rows={2}
                      value={item.proposedAction}
                      onChange={(event) => updateAction(item.id, "proposedAction", event.target.value)}
                      placeholder="Describe the corrective action and control measures"
                      className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-burgundy-500"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-gray-600">Timescale</span>
                    <input
                      value={item.timescale}
                      onChange={(event) => updateAction(item.id, "timescale", event.target.value)}
                      placeholder="e.g. Immediately / 30 days"
                      className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-burgundy-500"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-gray-600">Person responsible</span>
                    <input
                      value={item.responsible}
                      onChange={(event) => updateAction(item.id, "responsible", event.target.value)}
                      placeholder="Name or role"
                      className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-burgundy-500"
                    />
                  </label>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={addAction}
              className="inline-flex items-center gap-2 rounded-xl border border-burgundy-300 bg-white px-4 py-2.5 text-sm font-semibold text-burgundy-800 hover:bg-burgundy-50"
            >
              <Plus className="h-4 w-4" />
              Add action item
            </button>

            <div className="rounded-xl border border-burgundy-200 bg-burgundy-50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-burgundy-900">Client assessment document</h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-700">
                    Generate a local PDF with premises details, checklist responses, notes, actions, and review record.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={downloadPdf}
                    className="inline-flex items-center gap-2 rounded-xl bg-scarlet-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-scarlet-700"
                  >
                    <FileDown className="h-4 w-4" />
                    Download PDF
                  </button>
                  <a
                    href={inspectionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#20bd5a]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Request Site Inspection
                  </a>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-gray-600">
                The WhatsApp link opens a draft containing the premises details and checklist summary shown above. Nothing is sent until you review and send it.
              </p>
              {downloadError && (
                <p role="alert" className="mt-3 rounded-lg border border-scarlet-300 bg-white px-3 py-2 text-sm text-scarlet-800">
                  {downloadError}
                </p>
              )}
              <p className="mt-3 text-[11px] leading-relaxed text-gray-600">
                This report records the site findings and is not a substitute for review by a competent fire safety professional or applicable local requirements.
              </p>
            </div>
          </div>
        )}
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ivory-200 pt-4">
        <button
          type="button"
          disabled={activeTabIndex === 0}
          onClick={() => setActiveTab(TABS[Math.max(0, activeTabIndex - 1)].id)}
          className="inline-flex items-center gap-2 rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-sm font-semibold text-burgundy-800 hover:bg-ivory-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous section
        </button>
        <p className="text-xs font-semibold text-gray-500">
          {currentTab.label} · Section {activeTabIndex + 1} of {TABS.length}
        </p>
        <button
          type="button"
          disabled={activeTabIndex === TABS.length - 1}
          onClick={() => setActiveTab(TABS[Math.min(TABS.length - 1, activeTabIndex + 1)].id)}
          className="inline-flex items-center gap-2 rounded-xl bg-burgundy-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-burgundy-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next section
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-gray-500">
        BolteK’s screening checklist is not an official inspection or certification. Confirm all findings against NBC 107, applicable local requirements, and advice from a competent fire-safety professional.
      </p>
      </main>
    </ToolModal>
  );
}
