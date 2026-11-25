"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";

export default function SprinklerEstimatorPage() {
  const [area, setArea] = useState(5000);
  const [hazard, setHazard] = useState<"light" | "ordinary" | "extra">("ordinary");

  const coveragePerHead = hazard === "light" ? 200 : hazard === "ordinary" ? 130 : 100;
  const heads = Math.max(1, Math.ceil(area / coveragePerHead));
  const tempRating = hazard === "extra" ? "79°C / 93°C (Yellow/Green Bulb)" : "68°C (Red Bulb)";

  return (
    <ToolPageLayout
      title="Sprinkler System Estimator"
      subtitle="Estimate automatic sprinkler heads and temperature ratings based on floor area and hazard class."
      badge="P2 • System Planning"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Hazard Classification</label>
          <select
            value={hazard}
            onChange={(e) => setHazard(e.target.value as "light" | "ordinary" | "extra")}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          >
            <option value="light">Light Hazard (Offices, Hotels, Schools)</option>
            <option value="ordinary">Ordinary Hazard (Retail, Parking, Light Mfg)</option>
            <option value="extra">Extra Hazard (Factories, Warehouses, Paint)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Protected Area (sq. ft.)</label>
          <input
            type="number"
            min={200}
            step={200}
            value={area}
            onChange={(e) => setArea(Math.max(200, Number(e.target.value) || 200))}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Estimated Sprinkler Heads</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{heads}</p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Max Coverage / Head</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{coveragePerHead} sq. ft.</p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Recommended Bulb Rating</p>
          <p className="text-base font-bold text-burgundy-900 mt-1">{tempRating}</p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
