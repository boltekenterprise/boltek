"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";

export default function TrainingQuotePage() {
  const [participants, setParticipants] = useState(25);
  const [level, setLevel] = useState<"basic" | "practical" | "warden">("practical");

  const duration = level === "basic" ? "2 Hours" : level === "practical" ? "Half Day (4 Hours)" : "Full Day (6–7 Hours)";
  const batches = Math.max(1, Math.ceil(participants / 30));

  return (
    <ToolPageLayout
      title="Fire Safety Training Quote"
      subtitle="Plan fire safety & live extinguisher training for your office, factory, hotel, or school."
      badge="P3 • Training"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Training Level</label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as "basic" | "practical" | "warden")}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          >
            <option value="basic">Basic Fire Awareness (Classroom)</option>
            <option value="practical">Hands-On Extinguisher + Evacuation</option>
            <option value="warden">Fire Warden &amp; Hydrant Drill (Full)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Number of Participants</label>
          <input
            type="number"
            min={5}
            max={500}
            value={participants}
            onChange={(e) => setParticipants(Math.max(5, Number(e.target.value) || 5))}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Recommended Duration</p>
          <p className="text-xl font-extrabold text-burgundy-900 mt-1">{duration}</p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Suggested Batches (max 30/batch)</p>
          <p className="text-xl font-extrabold text-burgundy-900 mt-1">{batches} {batches === 1 ? "Batch" : "Batches"}</p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
