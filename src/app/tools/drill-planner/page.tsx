"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";

export default function DrillPlannerPage() {
  const [occupants, setOccupants] = useState(60);
  const [floors, setFloors] = useState(3);

  const wardensNeeded = Math.max(floors, Math.ceil(occupants / 20));
  const targetEvacMinutes = Math.min(8, 2 + Math.ceil(floors * 0.7));

  return (
    <ToolPageLayout
      title="Evacuation Drill Planner"
      subtitle="Calculate fire wardens needed and target evacuation time for your next building drill."
      badge="P3 • Drill Planning"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Total Occupants / Staff</label>
          <input
            type="number"
            min={5}
            value={occupants}
            onChange={(e) => setOccupants(Math.max(5, Number(e.target.value) || 5))}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">Number of Floors</label>
          <input
            type="number"
            min={1}
            value={floors}
            onChange={(e) => setFloors(Math.max(1, Number(e.target.value) || 1))}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Floor Wardens Recommended</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{wardensNeeded}</p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Target Evacuation Time</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">&le; {targetEvacMinutes} mins</p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
