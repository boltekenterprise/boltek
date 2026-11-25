"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";

export default function SystemRequirementCheckPage() {
  const [floors, setFloors] = useState(5);
  const [useType, setUseType] = useState<"residential" | "commercial" | "industrial" | "hospital">("commercial");

  const systems = [
    "Portable Fire Extinguishers (ABC / CO₂)",
    floors >= 2 || useType !== "residential" ? "Fire Detection & Alarm System" : null,
    floors >= 4 || useType === "industrial" || useType === "hospital" ? "Wet Riser / Fire Hydrant System" : null,
    floors >= 5 || useType === "hospital" ? "Automatic Sprinkler System" : null,
    "Emergency Exit Signage & Evacuation Plan",
  ].filter(Boolean) as string[];

  return (
    <ToolPageLayout
      title="Which Fire Systems Does My Building Need?"
      subtitle="Get a quick baseline of recommended fire protection systems by building type and height."
      badge="P2 • Compliance Check"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Building Use</label>
          <select
            value={useType}
            onChange={(e) => setUseType(e.target.value as "residential" | "commercial" | "industrial" | "hospital")}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          >
            <option value="residential">Residential / Apartment</option>
            <option value="commercial">Commercial / Office / Hotel</option>
            <option value="industrial">Factory / Warehouse</option>
            <option value="hospital">Hospital / Healthcare</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Total Floors</label>
          <input
            type="number"
            min={1}
            max={50}
            value={floors}
            onChange={(e) => setFloors(Math.max(1, Number(e.target.value) || 1))}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-5">
        <p className="text-sm font-bold text-burgundy-900 mb-3">Recommended Systems:</p>
        <ul className="space-y-2">
          {systems.map((sys) => (
            <li key={sys} className="text-sm text-burgundy-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-scarlet-500" />
              <span>{sys}</span>
            </li>
          ))}
        </ul>
      </div>
    </ToolPageLayout>
  );
}
