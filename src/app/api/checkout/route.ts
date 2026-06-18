import { NextResponse } from "next/server";
import { z } from "zod";
import { addOns, packages } from "@/content/site";
import { createServiceClient } from "@/lib/supabase";
import { getPackageById, stripe } from "@/lib/stripe";

const checkoutSchema = z.object({
  packageId: z.string(),
  checkIn: z.string(),
  name: z.string().min(1),
  email: z.string().email(),
  addOnIds: z.array(z.string()).default([]),
});

export async function POST(request: Request) {
  try {
    const body = checkoutSchema.parse(await request.json());
    const pkg = getPackageById(body.packageId);
    if (!pkg) {
      return NextResponse.json({ error: "Invalid package" }, { status: 400 });
    }

    const selectedAddOns = addOns.filter((a) => body.addOnIds.includes(a.id));
    const addOnTotal = selectedAddOns.reduce((s, a) => s + a.priceUsd, 0);
    const totalCents = (pkg.priceUsd + addOnTotal) * 100;

    const checkIn = new Date(body.checkIn);
    const checkOut = new Date(checkIn);
    checkOut.setDate(checkOut.getDate() + pkg.duration);

    const supabase = createServiceClient();
    let bookingId: string | undefined;

    if (supabase) {
      const { data, error } = await supabase
        .from("bookings")
        .insert({
          guest_name: body.name,
          guest_email: body.email,
          package_id: body.packageId,
          check_in: body.checkIn,
          check_out: checkOut.toISOString().split("T")[0],
          add_on_ids: body.addOnIds,
          total_usd: pkg.priceUsd + addOnTotal,
          status: "pending",
        })
        .select("id")
        .single();

      if (error) {
        console.error("Booking insert error:", error);
      } else {
        bookingId = data.id;
      }
    }

    if (!stripe) {
      return NextResponse.json(
        {
          error:
            "Stripe is not configured. Set STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.",
        },
        { status: 503 },
      );
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: body.email,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: pkg.name,
              description: `${pkg.duration} nights from ${body.checkIn}${
                selectedAddOns.length
                  ? ` + ${selectedAddOns.map((a) => a.name).join(", ")}`
                  : ""
              }`,
            },
            unit_amount: totalCents,
          },
          quantity: 1,
        },
      ],
      metadata: {
        bookingId: bookingId ?? "",
        packageId: body.packageId,
        checkIn: body.checkIn,
      },
      success_url: `${siteUrl}/book/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/book?cancelled=1`,
    });

    if (supabase && bookingId) {
      await supabase
        .from("bookings")
        .update({ stripe_session_id: session.id })
        .eq("id", bookingId);
    }

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Checkout failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
