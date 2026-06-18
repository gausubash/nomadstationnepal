import Link from "next/link";
import { BookingForm } from "@/components/booking/BookingForm";
import { packages } from "@/content/site";

export const metadata = {
  title: "Book Your Stay",
  description: "Book your Nepal workation — packages from one week to one month.",
};

export default function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ cancelled?: string }>;
}) {
  return (
    <div className="min-h-screen bg-stone-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <Link href="/#book" className="text-sm text-white/50 hover:text-white/80">
          ← Back to story
        </Link>
        <h1 className="font-display mt-8 text-4xl font-bold md:text-5xl">
          Book your stay
        </h1>
        <p className="mt-4 text-lg text-white/60">
          Choose a package, pick your dates, and secure your spot.
        </p>

        <div className="mt-12">
          <BookingForm />
        </div>

        <section className="mt-16 border-t border-white/10 pt-12">
          <h2 className="font-display text-xl font-semibold">All packages</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/50">
            {packages.map((p) => (
              <li key={p.id}>
                {p.name} — ${p.priceUsd} / {p.duration} nights
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
