"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { TripPlanner } from "@/components/planner/TripPlanner";
import { ItineraryDisplay } from "@/components/planner/ItineraryDisplay";
import type { Itinerary } from "@/lib/ai/plan-trip";
import { siteConfig } from "@/content/site";

export function PlanPageClient() {
  const searchParams = useSearchParams();
  const shareId = searchParams.get("id");
  const [sharedItinerary, setSharedItinerary] = useState<Itinerary | null>(null);
  const [loading, setLoading] = useState(Boolean(shareId));

  useEffect(() => {
    if (!shareId) return;
    fetch(`/api/plan-trip?id=${shareId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.itinerary) setSharedItinerary(data.itinerary);
      })
      .finally(() => setLoading(false));
  }, [shareId]);

  return (
    <div className="min-h-screen bg-stone-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-white/50 hover:text-white/80">
          ← Back to story
        </Link>
        <h1 className="font-display mt-8 text-4xl font-bold md:text-5xl">
          AI workation planner
        </h1>
        <p className="mt-4 text-lg text-white/60">{siteConfig.description}</p>

        {loading && (
          <p className="mt-8 text-white/50">Loading shared plan…</p>
        )}

        {sharedItinerary && !loading && (
          <div className="mt-8">
            <ItineraryDisplay itinerary={sharedItinerary} />
          </div>
        )}

        <div className="mt-12">
          <TripPlanner />
        </div>
      </div>
    </div>
  );
}
