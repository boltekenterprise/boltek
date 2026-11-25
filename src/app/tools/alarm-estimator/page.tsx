"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";

export default function AlarmEstimatorPage() {
  const [floors, setFloors] = useState(3);
  const [areaPerFloor, setAreaPerFloor] = useState(2500);
  const [systemType, setSystemType] = useState<"conventional" | "addressable">("addressable");

  const smokeDetectors = floors * Math.max(2, Math.ceil(areaPerFloor / 650));
  const heatDetectors = floors * 1;
  const manualCallPoints = floors * Math.max(1, Math.ceil(areaPerFloor / 3500));
  const hooters = floors * Math.max(1, Math.ceil(areaPerFloor / 3500));
  const panelType = systemType === "addressable" ? `${Math.max(1, Math.ceil((smokeDetectors + heatDetectors) / 120))}-Loop Addressable Panel` : `${Math.max(2, floors)}-Zone Conventional Panel`;

  return (
    <ToolPageLayout
      title="Fire Alarm Estimator"
      subtitle="Calculate smoke detectors, heat detectors, manual call points, hooters, and panel size."
      badge="P1 • Core Estimator"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">System Type</label>
          <select
            value={systemType}
            onChange={(e) => setSystemType(e.target.value as "conventional" | "addressable")}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          >
            <option value="addressable">Addressable (Smart / Pinpoint)</option>
            <option value="conventional">Conventional (Zone-based)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Floors</label>
          <input
            type="number"
            min={1}
            max={50}
            value={floors}
            onChange={(e) => setFloors(Math.max(1, Number(e.target.value) || 1))}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Area per Floor (sq. ft.)</label>
          <input
            type="number"
            min={400}
            step={250}
            value={areaPerFloor}
            onChange={(e) => setAreaPerFloor(Math.max(400, Number(e.target.value) || 400))}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Smoke Detectors</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{smokeDetectors}</p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Heat Detectors</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{heatDetectors}</p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Manual Call Points</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{manualCallPoints}</p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Sounders / Hooters</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{hooters}</p>
        </div>
      </div>
      <p className="text-sm font-semibold text-burgundy-800">
        Recommended Control Panel: <span className="text-scarlet-600">{panelType}</span>
      </p>
    </ToolPageLayout>
  );
}
