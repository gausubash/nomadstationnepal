import type { Itinerary } from "@/lib/ai/plan-trip";

type ItineraryDisplayProps = {
  itinerary: Itinerary;
};

export function ItineraryDisplay({ itinerary }: ItineraryDisplayProps) {
  return (
    <div className="space-y-8 rounded-2xl border border-white/10 bg-stone-900/80 p-6 md:p-8">
      <div>
        <h3 className="font-display text-2xl font-semibold">Your workation plan</h3>
        <p className="mt-2 text-white/70">{itinerary.summary}</p>
      </div>

      <section>
        <h4 className="text-sm tracking-widest text-amber-300 uppercase">Weekdays</h4>
        <ul className="mt-4 space-y-4">
          {itinerary.weekdaySchedule.map((day) => (
            <li
              key={day.day}
              className="rounded-xl border border-white/10 p-4"
            >
              <p className="font-semibold">{day.day}</p>
              <ul className="mt-2 space-y-1 text-sm text-white/60">
                {day.focusBlocks.map((block) => (
                  <li key={block}>· {block}</li>
                ))}
              </ul>
              <p className="mt-2 text-sm text-white/50">{day.coworkingTip}</p>
              {day.communityEvent && (
                <p className="mt-1 text-sm text-amber-300/80">{day.communityEvent}</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h4 className="text-sm tracking-widest text-amber-300 uppercase">
          Weekend options
        </h4>
        <ul className="mt-4 space-y-4">
          {itinerary.weekendOptions.map((opt) => (
            <li
              key={opt.title}
              className="rounded-xl border border-white/10 p-4"
            >
              <p className="font-semibold">{opt.title}</p>
              <p className="mt-1 text-sm text-white/60">{opt.description}</p>
              <p className="mt-2 text-xs text-white/40">
                {opt.travelTime} · {opt.estimatedCostUsd}
              </p>
              <p className="mt-2 text-xs text-white/50">
                Pack: {opt.packingNotes.join(", ")}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 p-4">
          <p className="text-xs text-amber-300 uppercase">Friday evening</p>
          <p className="mt-2 text-sm text-white/60">
            {itinerary.transitionTips.fridayEvening}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 p-4">
          <p className="text-xs text-amber-300 uppercase">Sunday return</p>
          <p className="mt-2 text-sm text-white/60">
            {itinerary.transitionTips.sundayReturn}
          </p>
        </div>
      </section>

      <p className="text-xs text-white/40">{itinerary.disclaimer}</p>
    </div>
  );
}
