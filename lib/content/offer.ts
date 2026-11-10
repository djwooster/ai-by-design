export type PriceStep = {
  label: string;
  price: number | null;
  /** After the price, e.g. "/mo". */
  per?: string;
  when: string;
  current?: boolean;
};

export const offer = {
  course: "Ship Your App with Claude Code",
  promise:
    "Design, build and ship a productivity iOS app to the App Store with Claude Code, following the AI by Design Method.",
  cta: "Join on Skool",
  /** Sits under the main buttons so the hop to Skool isn't a surprise. */
  checkoutNote: "You'll check out on Skool, where the course and community live.",

  /** The Skool checkout. Until it's set, every founding CTA points at the offer section. */
  checkoutUrl: "https://www.skool.com/ai-by-design/about" as string | null,

  /** One payment for lifetime membership: this course, every future course, the community and the calls. */
  foundingPrice: 99,
  /** Monthly, for everyone who joins from launch day. */
  launchPrice: 79,
  currency: "USD",
  launchDate: "2027-01-01",

  /**
   * Founding spots. `remaining` shows on the site only when it's a real number
   * DJ has set from Skool; leave it null rather than guess.
   */
  foundingSpots: {
    total: 150,
    remaining: null as number | null,
  },

  liveCallsPerWeek: 2,

  priceRoadmap: [
    { label: "Founding", price: 99, when: "One payment · first 150 members", current: true },
    { label: "Membership", price: 79, per: "/mo", when: "From Jan 1, 2027" },
  ] satisfies PriceStep[],

  includes: [
    "The self-paced course and community in Skool",
    "Every future course, included for life",
    "2 live calls a week with DJ from Jan 1, 2027: Q&A, members' app reviews, live builds",
    "Every call recorded",
  ],

  guarantee:
    "If the course doesn't launch, you get every dollar back. Once it does, you have 14 days to ask for a full refund, no questions asked.",
};

/** "$79/mo": the membership price after launch. */
export function formatLaunchPrice() {
  return `${formatPrice(offer.launchPrice)}/mo`;
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: offer.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
