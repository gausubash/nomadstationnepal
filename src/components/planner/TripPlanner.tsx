"use client";

import { useState } from "react";
import type { Itinerary } from "@/lib/ai/plan-trip";
import { cities, interests } from "@/content/site";
import { ItineraryDisplay } from "./ItineraryDisplay";

const WORK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

type TripPlannerProps = {
  compact?: boolean;
};

export function TripPlanner({ compact = false }: TripPlannerProps) {
  const today = new Date().toISOString().split("T")[0];
  const nextMonth = new Date();
  nextMonth.setDate(nextMonth.getDate() + 14);
  const defaultEnd = nextMonth.toISOString().split("T")[0];

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [shareId, setShareId] = useState<string | null>(null);

  const [form, setForm] = useState({
    startDate: today,
    endDate: defaultEnd,
    workDays: ["Mon", "Tue", "Wed", "Thu", "Fri"] as string[],
    city: "Flexible" as (typeof cities)[number],
    selectedInterests: ["trek", "lakes"] as string[],
    fitnessLevel: "moderate" as "easy" | "moderate" | "challenging",
    budgetBand: "mid" as "budget" | "mid" | "premium",
    email: "",
  });

  const toggleWorkDay = (day: string) => {
    setForm((f) => ({
      ...f,
      workDays: f.workDays.includes(day)
        ? f.workDays.filter((d) => d !== day)
        : [...f.workDays, day],
    }));
  };

  const toggleInterest = (interest: string) => {
    setForm((f) => ({
      ...f,
      selectedInterests: f.selectedInterests.includes(interest)
        ? f.selectedInterests.filter((i) => i !== interest)
        : [...f.selectedInterests, interest],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setShareId(null);

    try {
      const res = await fetch("/api/plan-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startDate: form.startDate,
          endDate: form.endDate,
          workDays: form.workDays,
          city: form.city,
          interests: form.selectedInterests,
          fitnessLevel: form.fitnessLevel,
          budgetBand: form.budgetBand,
          email: form.email || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to generate plan");

      setItinerary(data.itinerary);
      if (data.shareId) setShareId(data.shareId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={compact ? "" : "mx-auto max-w-3xl"}>
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm md:p-8"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm">
            <span className="text-white/60">Start date</span>
            <input
              type="date"
              required
              value={form.startDate}
              onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-white/10 bg-stone-900 px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            <span className="text-white/60">End date</span>
            <input
              type="date"
              required
              value={form.endDate}
              onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-white/10 bg-stone-900 px-3 py-2"
            />
          </label>
        </div>

        <fieldset>
          <legend className="text-sm text-white/60">Work days</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {WORK_DAYS.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => toggleWorkDay(day)}
                className={`rounded-full px-3 py-1 text-sm ${
                  form.workDays.includes(day)
                    ? "bg-amber-400 text-stone-900"
                    : "border border-white/20 text-white/60"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="block text-sm">
          <span className="text-white/60">Base city</span>
          <select
            value={form.city}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                city: e.target.value as (typeof cities)[number],
              }))
            }
            className="mt-1 w-full rounded-lg border border-white/10 bg-stone-900 px-3 py-2"
          >
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <fieldset>
          <legend className="text-sm text-white/60">Interests</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {interests.map((interest) => (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterest(interest)}
                className={`rounded-full px-3 py-1 text-sm capitalize ${
                  form.selectedInterests.includes(interest)
                    ? "bg-amber-400 text-stone-900"
                    : "border border-white/20 text-white/60"
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-sm">
            <span className="text-white/60">Fitness level</span>
            <select
              value={form.fitnessLevel}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  fitnessLevel: e.target.value as typeof f.fitnessLevel,
                }))
              }
              className="mt-1 w-full rounded-lg border border-white/10 bg-stone-900 px-3 py-2 capitalize"
            >
              {(["easy", "moderate", "challenging"] as const).map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-white/60">Budget</span>
            <select
              value={form.budgetBand}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  budgetBand: e.target.value as typeof f.budgetBand,
                }))
              }
              className="mt-1 w-full rounded-lg border border-white/10 bg-stone-900 px-3 py-2 capitalize"
            >
              {(["budget", "mid", "premium"] as const).map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </label>
        </div>

        {!compact && (
          <label className="block text-sm">
            <span className="text-white/60">Email (optional — save & share)</span>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-lg border border-white/10 bg-stone-900 px-3 py-2"
            />
          </label>
        )}

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={loading || form.workDays.length === 0}
          className="w-full rounded-full bg-amber-400 py-3 font-semibold text-stone-900 disabled:opacity-50"
        >
          {loading ? "Planning your workation…" : "Generate workation plan"}
        </button>
      </form>

      {itinerary && (
        <div className="mt-8">
          {shareId && (
            <p className="mb-4 text-sm text-amber-300">
              Share link:{" "}
              <a
                href={`/plan?id=${shareId}`}
                className="underline"
              >
                {typeof window !== "undefined" ? window.location.origin : ""}/plan?id={shareId}
              </a>
            </p>
          )}
          <ItineraryDisplay itinerary={itinerary} />
        </div>
      )}
    </div>
  );
}
