export const siteConfig = {
  name: "Nomad Station Nepal",
  tagline: "Work from Nepal. Live fully on weekends.",
  description:
    "Digital nomad co-living and coworking in Nepal — productive weekdays, Himalayan adventures on weekends.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nomadstationnepal.com",
  email: "hello@nomadstationnepal.com",
  whatsapp: "+9779800000000",
};

export const chapters = [
  { id: "arrival", label: "Arrival" },
  { id: "work", label: "Work" },
  { id: "weekends", label: "Weekends" },
  { id: "planner", label: "Plan" },
  { id: "book", label: "Book" },
] as const;

export const workAmenities = [
  {
    title: "Fiber-speed WiFi",
    description: "100+ Mbps with backup — video calls without the panic.",
    icon: "wifi",
  },
  {
    title: "Coworking zones",
    description: "Standing desks, quiet pods, and a sunlit common table.",
    icon: "desk",
  },
  {
    title: "Nomad community",
    description: "Weekly masterminds, skill shares, and rooftop dinners.",
    icon: "community",
  },
  {
    title: "Comfortable stays",
    description: "Dorms to private rooms — all designed for long stays.",
    icon: "bed",
  },
];

export const weekendOptions = [
  {
    id: "trek",
    label: "Trek",
    headline: "Annapurna trails at sunrise",
    description:
      "Day hikes to viewpoints or multi-day treks — your legs, your pace.",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe5d50f31?w=1200&q=80",
  },
  {
    id: "lake",
    label: "Lake",
    headline: "Phewa Lake at golden hour",
    description:
      "Kayak, lakeside cafés, and mountain reflections that reset your mind.",
    image:
      "https://images.unsplash.com/photo-1589308078059-14145cc4a6a2?w=1200&q=80",
  },
  {
    id: "culture",
    label: "Culture",
    headline: "Temples, markets, and old towns",
    description:
      "Walk centuries of history between morning standups and evening momos.",
    image:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200&q=80",
  },
  {
    id: "food",
    label: "Food",
    headline: "Dal bhat power, all day",
    description:
      "Cooking classes, street food tours, and the best thukpa in town.",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93d0f?w=1200&q=80",
  },
] as const;

export type WeekendOptionId = (typeof weekendOptions)[number]["id"];

export const packages = [
  {
    id: "workation-week",
    name: "Workation Week",
    duration: 7,
    priceUsd: 349,
    description: "7 nights co-living + coworking. Perfect first taste of Nepal.",
    highlights: ["Coworking access", "Community events", "City guide"],
  },
  {
    id: "two-week-immersion",
    name: "Two-Week Immersion",
    duration: 14,
    priceUsd: 649,
    description: "Two full work weeks plus two adventure weekends.",
    highlights: ["Everything in Week", "Weekend trek add-on discount", "Laundry included"],
    featured: true,
  },
  {
    id: "monthly-nomad",
    name: "Monthly Nomad Pass",
    duration: 30,
    priceUsd: 1199,
    description: "Live the rhythm — deep work, deep Nepal.",
    highlights: ["Best nightly rate", "Priority booking", "Airport pickup"],
  },
] as const;

export const addOns = [
  { id: "weekend-trek", name: "Guided weekend trek", priceUsd: 120 },
  { id: "airport-pickup", name: "Airport pickup", priceUsd: 25 },
  { id: "private-room", name: "Private room upgrade", priceUsd: 15 },
] as const;

export const cities = ["Pokhara", "Kathmandu", "Flexible"] as const;

export const interests = [
  "trek",
  "yoga",
  "lakes",
  "temples",
  "food",
  "nightlife",
] as const;

export const heroMedia = {
  image:
    "https://images.unsplash.com/photo-1544735716-392fe5d50f31?w=1920&q=80",
  poster:
    "https://images.unsplash.com/photo-1544735716-392fe5d50f31?w=1920&q=80",
};
