import Link from "next/link";

export const metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-stone-950 px-6 py-16 text-white">
      <article className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-white/50 hover:text-white/80">
          ← Home
        </Link>
        <h1 className="font-display mt-8 text-3xl font-bold">Terms of Service</h1>
        <div className="mt-8 space-y-4 text-white/70">
          <p>
            By booking with Nomad Station Nepal, you agree to our house rules,
            cancellation policy, and local regulations.
          </p>
          <p>
            AI-generated itineraries are for inspiration only. Verify trail conditions,
            permits, and safety with local guides before adventure activities.
          </p>
          <p>
            Refunds: cancellations 14+ days before check-in receive a full refund minus
            processing fees. Contact hello@nomadstationnepal.com for changes.
          </p>
        </div>
      </article>
    </div>
  );
}
