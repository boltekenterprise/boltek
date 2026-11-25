"use client";

import { useState } from "react";
import ToolPageLayout from "@/components/ToolPageLayout";

const QUESTIONS = [
  "Are all fire extinguishers serviced and within their inspection date?",
  "Are emergency exits unlocked, unobstructed, and clearly marked?",
  "Is there a working fire alarm / smoke detection system?",
  "Are electrical panels and wiring free from overloading or exposed joints?",
  "Are flammable materials stored safely away from ignition sources?",
  "Have staff/occupants received fire safety training in the last 12 months?",
  "Is there an active Annual Maintenance Contract (AMC) for fire systems?",
  "Are fire hydrants / hose reels accessible and pressurized (if installed)?",
];

export default function FireRiskAssessmentPage() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});

  const toggle = (idx: number) => setAnswers((p) => ({ ...p, [idx]: !p[idx] }));
  const yesCount = Object.values(answers).filter(Boolean).length;
  const scorePct = Math.round((yesCount / QUESTIONS.length) * 100);

  const riskLevel =
    scorePct >= 80 ? { label: "Low Risk", color: "text-emerald-700 bg-emerald-50 border-emerald-200" } :
    scorePct >= 50 ? { label: "Moderate Risk", color: "text-amber-700 bg-amber-50 border-amber-200" } :
    { label: "High Risk — Action Needed", color: "text-scarlet-700 bg-scarlet-50 border-scarlet-200" };

  return (
    <ToolPageLayout
      title="Fire Risk Assessment"
      subtitle="Check off the safety controls currently in place to evaluate your building's fire risk level."
      badge="P1 • Risk Audit"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 rounded-xl bg-ivory-50 border border-ivory-300">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-gray-500">Compliance Score</p>
          <p className="text-3xl font-extrabold text-burgundy-900">{scorePct}%</p>
        </div>
        <span className={`px-4 py-1.5 rounded-full text-sm font-bold border ${riskLevel.color}`}>
          {riskLevel.label}
        </span>
      </div>

      <ul className="space-y-3">
        {QUESTIONS.map((q, idx) => (
          <li key={idx}>
            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-ivory-200 hover:bg-ivory-50 cursor-pointer">
              <input
                type="checkbox"
                checked={!!answers[idx]}
                onChange={() => toggle(idx)}
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-burgundy-600"
              />
              <span className="text-sm text-gray-700">{q}</span>
            </label>
          </li>
        ))}
      </ul>
    </ToolPageLayout>
  );
}
