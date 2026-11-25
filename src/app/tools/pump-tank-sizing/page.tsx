"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";

export default function PumpTankSizingPage() {
  const [flowLpm, setFlowLpm] = useState(1620);
  const [durationMins, setDurationMins] = useState(60);
  const [buildingHeightM, setBuildingHeightM] = useState(18);

  const tankVolumeLiters = flowLpm * durationMins;
  const staticHeadM = buildingHeightM;
  const residualAndFrictionM = 35; // ~3.5 bar residual + friction allowance
  const totalPumpHeadM = staticHeadM + residualAndFrictionM;

  return (
    <ToolPageLayout
      title="Fire Pump &amp; Tank Sizing Calculator"
      subtitle="Engineering calculator for fire water storage tank volume, static head, and total pump head (for engineers &amp; students)."
      badge="P3 • Engineering"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Design Flow Rate (LPM)</label>
          <input
            type="number"
            min={200}
            step={100}
            value={flowLpm}
            onChange={(e) => setFlowLpm(Math.max(200, Number(e.target.value) || 200))}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Duration (Minutes)</label>
          <input
            type="number"
            min={30}
            step={15}
            value={durationMins}
            onChange={(e) => setDurationMins(Math.max(30, Number(e.target.value) || 30))}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Building Height (Meters)</label>
          <input
            type="number"
            min={3}
            value={buildingHeightM}
            onChange={(e) => setBuildingHeightM(Math.max(3, Number(e.target.value) || 3))}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Fire Water Tank Volume</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">
            {tankVolumeLiters.toLocaleString()} L
          </p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Total Pump Head (Est.)</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{totalPumpHeadM} m</p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Approx. Pressure</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">
            {(totalPumpHeadM / 10.2).toFixed(1)} bar
          </p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
