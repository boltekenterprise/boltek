import { createToolMetadata } from "@/lib/toolMetadata";

export const metadata = createToolMetadata({
  title: "Free Fire Risk Assessment Checklist & PDF Report | BolteK",
  description: "Complete a practical fire risk screening checklist, record actions, and download a PDF report for your building in Nepal.",
  path: "/tools/fire-risk-assessment",
});

export default function FireRiskAssessmentLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
