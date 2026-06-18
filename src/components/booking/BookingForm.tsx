"use client";

import { useState } from "react";
import { addOns, packages } from "@/content/site";

export function BookingForm() {
  const today = new Date().toISOString().split("T")[0];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<{
    packageId: string;
    checkIn: string;
    name: string;
    email: string;
    addOnIds: string[];
  }>({
    packageId: packages[1].id,
    checkIn: today,
    name: "",
    email: "",
    addOnIds: [] as string[],
  });

  const selectedPackage = packages.find((p) => p.id === form.packageId)!;

  const toggleAddOn = (id: string) => {
    setForm((f) => ({
      ...f,
      addOnIds: f.addOnIds.includes(id)
        ? f.addOnIds.filter((a) => a !== id)
        : [...f.addOnIds, id],
    }));
  };

  const addOnTotal = addOns
    .filter((a) => form.addOnIds.includes(a.id))
    .reduce((sum, a) => sum + a.priceUsd, 0);

  const total = selectedPackage.priceUsd + addOnTotal;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Checkout failed");
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <fieldset>
        <legend className="font-display text-xl font-semibold">Choose package</legend>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {packages.map((pkg) => (
            <label
              key={pkg.id}
              className={`cursor-pointer rounded-2xl border p-6 transition-colors ${
                form.packageId === pkg.id
                  ? "border-amber-400 bg-amber-400/10"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              <input
                type="radio"
                name="package"
                value={pkg.id}
                checked={form.packageId === pkg.id}
                onChange={() => setForm((f) => ({ ...f, packageId: pkg.id }))}
                className="sr-only"
              />
              <p className="font-semibold">{pkg.name}</p>
              <p className="mt-2 text-2xl font-bold text-amber-300">${pkg.priceUsd}</p>
              <p className="mt-1 text-sm text-white/50">{pkg.duration} nights</p>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="text-sm text-white/60">Check-in date</span>
        <input
          type="date"
          required
          min={today}
          value={form.checkIn}
          onChange={(e) => setForm((f) => ({ ...f, checkIn: e.target.value }))}
          className="mt-1 w-full max-w-xs rounded-lg border border-white/10 bg-stone-900 px-3 py-2"
        />
      </label>

      <fieldset>
        <legend className="text-sm text-white/60">Add-ons</legend>
        <div className="mt-3 space-y-2">
          {addOns.map((addon) => (
            <label
              key={addon.id}
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-white/10 px-4 py-3"
            >
              <input
                type="checkbox"
                checked={form.addOnIds.includes(addon.id)}
                onChange={() => toggleAddOn(addon.id)}
              />
              <span className="flex-1">{addon.name}</span>
              <span className="text-amber-300">+${addon.priceUsd}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block text-sm">
          <span className="text-white/60">Full name</span>
          <input
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-white/10 bg-stone-900 px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          <span className="text-white/60">Email</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-white/10 bg-stone-900 px-3 py-2"
          />
        </label>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm text-white/60">Total</p>
        <p className="font-display text-4xl font-bold text-amber-300">${total}</p>
        <p className="mt-1 text-xs text-white/40">USD · Secure payment via Stripe</p>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full max-w-md rounded-full bg-amber-400 py-4 text-lg font-semibold text-stone-900 disabled:opacity-50"
      >
        {loading ? "Redirecting to checkout…" : "Proceed to payment"}
      </button>
    </form>
  );
}
