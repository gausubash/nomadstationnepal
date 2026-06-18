import OpenAI from "openai";
import { z } from "zod";

export const planTripInputSchema = z.object({
  startDate: z.string(),
  endDate: z.string(),
  workDays: z.array(z.enum(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])),
  city: z.enum(["Pokhara", "Kathmandu", "Flexible"]),
  interests: z.array(z.string()),
  fitnessLevel: z.enum(["easy", "moderate", "challenging"]),
  budgetBand: z.enum(["budget", "mid", "premium"]),
  email: z.string().email().optional(),
});

export type PlanTripInput = z.infer<typeof planTripInputSchema>;

export const itinerarySchema = z.object({
  summary: z.string(),
  weekdaySchedule: z.array(
    z.object({
      day: z.string(),
      focusBlocks: z.array(z.string()),
      coworkingTip: z.string(),
      communityEvent: z.string().optional(),
    }),
  ),
  weekendOptions: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      travelTime: z.string(),
      estimatedCostUsd: z.string(),
      packingNotes: z.array(z.string()),
    }),
  ),
  transitionTips: z.object({
    fridayEvening: z.string(),
    sundayReturn: z.string(),
  }),
  disclaimer: z.string(),
});

export type Itinerary = z.infer<typeof itinerarySchema>;

const SYSTEM_PROMPT = `You are a Nepal workation planner for digital nomads at Nomad Station Nepal.
Create realistic itineraries balancing remote work on work days with weekend adventures near Pokhara or Kathmandu.
Never recommend dangerous off-trail trekking, high-altitude routes without acclimatization, or illegal activities.
Keep travel times realistic. Include cost estimates in USD as ranges.
Respond ONLY with valid JSON matching the required schema.`;

function buildUserPrompt(input: PlanTripInput) {
  return `Plan a workation from ${input.startDate} to ${input.endDate}.
Work days: ${input.workDays.join(", ")}.
Base city: ${input.city}.
Interests: ${input.interests.join(", ")}.
Fitness: ${input.fitnessLevel}. Budget: ${input.budgetBand}.

Return JSON with keys: summary, weekdaySchedule (array of {day, focusBlocks, coworkingTip, communityEvent?}), weekendOptions (2-3 items with title, description, travelTime, estimatedCostUsd, packingNotes), transitionTips ({fridayEvening, sundayReturn}), disclaimer.`;
}

export function generateMockItinerary(input: PlanTripInput): Itinerary {
  const city = input.city === "Flexible" ? "Pokhara" : input.city;
  return {
    summary: `A balanced ${city} workation from ${input.startDate} to ${input.endDate} — deep focus on work days, Himalayan adventures on weekends.`,
    weekdaySchedule: input.workDays.slice(0, 5).map((day) => ({
      day,
      focusBlocks: [
        "08:00–12:00 Deep work block (quiet pod)",
        "14:00–17:00 Calls & collaboration (common table)",
      ],
      coworkingTip: `Start on the rooftop deck for morning light — best WiFi in the ${city} space.`,
      communityEvent: day === "Wed" ? "Nomad dinner — local guest chef" : undefined,
    })),
    weekendOptions: [
      {
        title: "Sarangkot sunrise + lakeside reset",
        description:
          "Pre-dawn jeep to Sarangkot viewpoint, breakfast in town, afternoon kayak on Phewa Lake.",
        travelTime: "45 min to viewpoint, rest walkable",
        estimatedCostUsd: "$35–55",
        packingNotes: ["Warm layer", "Headlamp", "Sunscreen", "Water bottle"],
      },
      {
        title: "Old town culture walk",
        description:
          "Temple circuit, pottery square, and momo crawl through heritage alleys.",
        travelTime: "Half day, mostly on foot",
        estimatedCostUsd: "$15–30",
        packingNotes: ["Modest clothing for temples", "Cash for street food"],
      },
    ],
    transitionTips: {
      fridayEvening:
        "Log off by 5pm — group ride to lakeside for sunset and early night before Saturday adventure.",
      sundayReturn:
        "Back by 6pm — meal prep, laundry, and light planning for Monday deep work.",
    },
    disclaimer:
      "Verify weather, trail conditions, and permits locally. This plan is inspiration, not professional guide advice.",
  };
}

export async function generateItinerary(
  input: PlanTripInput,
): Promise<Itinerary> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return generateMockItinerary(input);
  }

  const openai = new OpenAI({ apiKey });
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: buildUserPrompt(input) },
    ],
    temperature: 0.7,
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    return generateMockItinerary(input);
  }

  const parsed = JSON.parse(content);
  return itinerarySchema.parse(parsed);
}
