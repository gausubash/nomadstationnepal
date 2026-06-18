import Link from "next/link";
import { siteConfig, workAmenities, weekendOptions, packages } from "@/content/site";
import { TripPlanner } from "@/components/planner/TripPlanner";

export function StaticStoryFallback() {
  return (
    <div className="min-h-screen bg-stone-950 text-white">
      <header className="border-b border-white/10 px-6 py-4">
        <p className="font-display text-lg font-semibold">{siteConfig.name}</p>
        <p className="text-white/60">{siteConfig.tagline}</p>
      </header>

      <section className="px-6 py-16">
        <h1 className="font-display text-4xl font-bold">{siteConfig.tagline}</h1>
        <p className="mt-4 max-w-xl text-white/70">{siteConfig.description}</p>
      </section>

      <section className="px-6 py-12">
        <h2 className="font-display text-2xl font-semibold">Work mode</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {workAmenities.map((a) => (
            <li key={a.title} className="rounded-2xl border border-white/10 p-6">
              <h3 className="font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-white/60">{a.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 py-12">
        <h2 className="font-display text-2xl font-semibold">Weekends</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {weekendOptions.map((w) => (
            <li key={w.id} className="overflow-hidden rounded-2xl border border-white/10">
              <img src={w.image} alt={w.headline} className="h-48 w-full object-cover" />
              <div className="p-6">
                <h3 className="font-semibold">{w.headline}</h3>
                <p className="mt-2 text-sm text-white/60">{w.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 py-12">
        <h2 className="font-display text-2xl font-semibold">AI workation planner</h2>
        <div className="mt-6">
          <TripPlanner />
        </div>
      </section>

      <section className="px-6 py-12">
        <h2 className="font-display text-2xl font-semibold">Book your stay</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {packages.map((p) => (
            <li key={p.id} className="rounded-2xl border border-white/10 p-6">
              <h3 className="font-semibold">{p.name}</h3>
              <p className="mt-2 text-2xl font-bold text-amber-300">${p.priceUsd}</p>
              <p className="mt-2 text-sm text-white/60">{p.description}</p>
            </li>
          ))}
        </ul>
        <Link
          href="/book"
          className="mt-8 inline-block rounded-full bg-amber-400 px-8 py-3 font-semibold text-stone-900"
        >
          Book now
        </Link>
      </section>
    </div>
  );
}
