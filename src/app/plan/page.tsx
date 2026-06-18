import { Suspense } from "react";
import { PlanPageClient } from "./PlanPageClient";

export const metadata = {
  title: "AI Workation Planner",
  description: "Plan your Nepal workation — balance remote work with weekend adventures.",
};

export default function PlanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-stone-950" />}>
      <PlanPageClient />
    </Suspense>
  );
}
