"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";

export default function AmcPackageFinderPage() {
  const [extinguishers, setExtinguishers] = useState(10);
  const [hasAlarm, setHasAlarm] = useState(true);
  const [hasHydrant, setHasHydrant] = useState(false);

  const tier =
    hasHydrant ? "Enterprise / Industrial AMC (Quarterly + Emergency)" :
    hasAlarm || extinguishers > 15 ? "Commercial Standard AMC (Semi-Annual)" :
    "Basic / Office AMC (Annual Inspection & Refilling)";

  return (
    <ToolPageLayout
      title="AMC Package Finder"
      subtitle="Find the right Annual Maintenance Contract (AMC) for your fire safety equipment."
      badge="P2 • Maintenance"
    >
      <div className="space-y-5 mb-8">
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">
            Number of Fire Extinguishers
          </label>
          <input
            type="number"
            min={1}
            value={extinguishers}
            onChange={(e) => setExtinguishers(Math.max(1, Number(e.target.value) || 1))}
            className="w-full sm:w-64 rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input type="checkbox" checked={hasAlarm} onChange={(e) => setHasAlarm(e.target.checked)} className="h-4 w-4 text-burgundy-600" />
            <span>Fire Alarm &amp; Detection System</span>
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input type="checkbox" checked={hasHydrant} onChange={(e) => setHasHydrant(e.target.checked)} className="h-4 w-4 text-burgundy-600" />
            <span>Fire Hydrant / Sprinkler System</span>
          </label>
        </div>
      </div>

      <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-5">
        <p className="text-xs uppercase tracking-wider font-semibold text-burgundy-700">Recommended AMC Plan</p>
        <p className="text-xl font-extrabold text-burgundy-900 mt-1">{tier}</p>
        <p className="text-sm text-gray-600 mt-2">
          Includes scheduled pressure/sensor testing, refilling support, compliance logbooks, and priority callout.
        </p>
      </div>
    </ToolPageLayout>
  );
}
