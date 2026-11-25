"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";

const HAZARDS = {
  general: { label: "General Office / Home (Wood, Paper, Plastics)", agent: "ABC Dry Chemical Powder (4 kg – 6 kg)", note: "Versatile all-rounder for Class A, B, and C fires." },
  electrical: { label: "Server Room / Electrical Panel", agent: "CO₂ (4.5 kg) or Clean Agent", note: "Leaves zero residue and will not damage sensitive electronics." },
  kitchen: { label: "Commercial Kitchen / Cooking Oils", agent: "Class K / Wet Chemical", note: "Saponifies hot cooking oils and prevents re-ignition." },
  flammable: { label: "Fuel / Chemical / Paint Storage", agent: "AFFF Foam (9 L) or ABC / BC Powder", note: "Smothers flammable liquid fires (Class B) effectively." },
};

export default function ExtinguisherSelectorPage() {
  const [hazard, setHazard] = useState<keyof typeof HAZARDS>("general");
  const selected = HAZARDS[hazard];

  return (
    <ToolPageLayout
      title="Fire Extinguisher Selector"
      subtitle="Match your specific room or fire hazard to the right extinguisher agent."
      badge="P3 • Equipment Selection"
    >
      <div className="mb-6">
        <label className="block text-sm font-semibold text-burgundy-900 mb-2">Select Hazard / Area</label>
        <select
          value={hazard}
          onChange={(e) => setHazard(e.target.value as keyof typeof HAZARDS)}
          className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
        >
          {Object.entries(HAZARDS).map(([key, val]) => (
            <option key={key} value={key}>{val.label}</option>
          ))}
        </select>
      </div>

      <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-5">
        <p className="text-xs uppercase tracking-wider font-semibold text-burgundy-700">Recommended Extinguisher</p>
        <p className="text-xl font-extrabold text-burgundy-900 mt-1">{selected.agent}</p>
        <p className="text-sm text-gray-600 mt-2">{selected.note}</p>
      </div>
    </ToolPageLayout>
  );
}
