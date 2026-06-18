import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import {
  generateItinerary,
  planTripInputSchema,
} from "@/lib/ai/plan-trip";
import { createServiceClient } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = planTripInputSchema.parse(body);
    const itinerary = await generateItinerary(input);

    let shareId: string | undefined;
    const supabase = createServiceClient();

    if (supabase) {
      shareId = randomUUID();
      const { error } = await supabase.from("itineraries").insert({
        id: shareId,
        email: input.email ?? null,
        input_json: input,
        itinerary_json: itinerary,
      });
      if (error) {
        console.error("Supabase insert error:", error);
        shareId = undefined;
      }
    }

    return NextResponse.json({ itinerary, shareId });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const supabase = createServiceClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("itineraries")
    .select("itinerary_json")
    .eq("id", id)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "Itinerary not found" }, { status: 404 });
  }

  return NextResponse.json({ itinerary: data.itinerary_json });
}
