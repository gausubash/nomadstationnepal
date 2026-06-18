import Link from "next/link";

export const metadata = {
  title: "Booking Confirmed",
};

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-950 px-6 text-center text-white">
      <p className="text-5xl">🏔️</p>
      <h1 className="font-display mt-6 text-4xl font-bold">You&apos;re booked!</h1>
      <p className="mt-4 max-w-md text-white/60">
        Thank you for choosing Nomad Station Nepal. A confirmation email will be
        sent shortly with your check-in details.
      </p>
      {session_id && (
        <p className="mt-4 text-xs text-white/30">Ref: {session_id.slice(0, 20)}…</p>
      )}
      <div className="mt-8 flex gap-4">
        <Link
          href="/plan"
          className="rounded-full border border-white/20 px-6 py-3 text-sm hover:border-white/40"
        >
          Plan your weekends
        </Link>
        <Link
          href="/"
          className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-stone-900"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
