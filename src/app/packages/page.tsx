import Link from "next/link";
import { packages } from "@/content/site";

export const metadata = {
  title: "Packages",
};

export default function PackagesPage() {
  return (
    <div className="min-h-screen bg-stone-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-white/50 hover:text-white/80">
          ← Home
        </Link>
        <h1 className="font-display mt-8 text-4xl font-bold">Packages</h1>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {packages.map((pkg) => (
            <li
              key={pkg.id}
              className="rounded-2xl border border-white/10 p-8"
            >
              <h2 className="text-xl font-semibold">{pkg.name}</h2>
              <p className="mt-4 text-3xl font-bold text-amber-300">${pkg.priceUsd}</p>
              <p className="text-sm text-white/50">{pkg.duration} nights</p>
              <p className="mt-4 text-sm text-white/60">{pkg.description}</p>
            </li>
          ))}
        </ul>
        <Link
          href="/book"
          className="mt-12 inline-block rounded-full bg-amber-400 px-8 py-3 font-semibold text-stone-900"
        >
          Book now
        </Link>
      </div>
    </div>
  );
}
