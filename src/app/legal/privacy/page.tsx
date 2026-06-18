import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        Nomad Station Nepal (&quot;we&quot;) collects information you provide when
        booking or using our AI planner, including name, email, and trip preferences.
      </p>
      <p>
        Payment processing is handled by Stripe. We do not store card details on our
        servers.
      </p>
      <p>
        Itinerary data may be stored to provide share links. Contact us at
        hello@nomadstationnepal.com to request deletion.
      </p>
    </LegalLayout>
  );
}

function LegalLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-stone-950 px-6 py-16 text-white">
      <article className="prose prose-invert mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-white/50 no-underline hover:text-white/80">
          ← Home
        </Link>
        <h1 className="font-display mt-8 text-3xl font-bold">{title}</h1>
        <div className="mt-8 space-y-4 text-white/70">{children}</div>
      </article>
    </div>
  );
}

export { LegalLayout };
