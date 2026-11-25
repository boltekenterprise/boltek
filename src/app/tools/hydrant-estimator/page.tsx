"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";

export default function HydrantEstimatorPage() {
  const [floors, setFloors] = useState(4);
  const [areaPerFloor, setAreaPerFloor] = useState(3000);
  const [buildingType, setBuildingType] = useState<"commercial" | "industrial" | "hospital">("commercial");

  const hydrantsPerFloor = Math.max(1, Math.ceil(areaPerFloor / 5000));
  const totalLandingValves = floors * hydrantsPerFloor;
  const hoseReels = floors * hydrantsPerFloor;
  const yardHydrants = buildingType === "industrial" ? Math.max(2, Math.ceil(areaPerFloor / 6000)) : 1;
  const recommendedPumpLPM = buildingType === "industrial" ? 2280 : 1620;

  return (
    <ToolPageLayout
      title="Fire Hydrant Estimator"
      subtitle="Estimate landing valves, hose reels, yard hydrants, and main pump capacity for your building."
      badge="P1 • Core Estimator"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">
            Building Type
          </label>
          <select
            value={buildingType}
            onChange={(e) => setBuildingType(e.target.value as "commercial" | "industrial" | "hospital")}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          >
            <option value="commercial">Commercial / Office / Hotel</option>
            <option value="industrial">Factory / Warehouse</option>
            <option value="hospital">Hospital / Healthcare</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">
            Number of Floors
          </label>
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
          <label className="block text-sm font-semibold text-burgundy-900 mb-2">
            Area per Floor (sq. ft.)
          </label>
          <input
            type="number"
            min={500}
            step={500}
            value={areaPerFloor}
            onChange={(e) => setAreaPerFloor(Math.max(500, Number(e.target.value) || 500))}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Landing Valves</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{totalLandingValves}</p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">First-Aid Hose Reels</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{hoseReels}</p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Yard Hydrants</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{yardHydrants}</p>
        </div>
        <div className="rounded-xl bg-burgundy-50 border border-burgundy-200 p-4">
          <p className="text-xs text-burgundy-700 font-medium">Main Pump Flow</p>
          <p className="text-2xl font-extrabold text-burgundy-900 mt-1">{recommendedPumpLPM} LPM</p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
