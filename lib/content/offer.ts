export type PriceStep = {
  label: string;
  price: number;
  when: string;
  current?: boolean;
};

export const offer = {
  course: "Ship Your App with Claude Code",
  promise:
    "Design, build and ship a productivity iOS app to the App Store with Claude Code, following the AI by Design Method.",
  cta: "Join free on Skool",
  /** Sits under the main buttons: what's free, and what the $99 buys. */
  checkoutNote: "The community is free. The course is a $99 one-time purchase inside it, $249 after Dec 31.",

  /** The Skool checkout. Until it's set, every founding CTA points at the offer section. */
  checkoutUrl: "https://www.skool.com/ai-by-design/about" as string | null,

  /** One-time, bought inside the free Skool community: lifetime access to the course. */
  foundingPrice: 99,
  /** After Dec 31, or once the founding seats are gone. */
  launchPrice: 249,
  currency: "USD",
  launchDate: "2027-01-01",
  /** Module 1 opens on launchDate; the full course is live on this date. */
  fullCourseDate: "2027-02-01",

  /**
   * Founding seats: $99 and the bonuses for the first `total`, until `closes`.
   * `remaining` shows on the site only when it's a real number DJ has set from
   * Skool; leave it null rather than guess.
   */
  foundingSpots: {
    total: 25,
    closes: "Dec 31",
    remaining: null as number | null,
  },

  liveCallsPerWeek: 2,

  priceRoadmap: [
    { label: "Founding", price: 99, when: "Now through Dec 31 · first 25", current: true },
    { label: "Launch", price: 249, when: "After Dec 31" },
  ] satisfies PriceStep[],

  includes: [
    "Lifetime access to the course, in Skool",
    "2 live calls a week with DJ from Jan 1, 2027: Q&A, members' app reviews, live builds",
    "Every call recorded",
    "The community, free for everyone",
  ],

  /** For the first 25 founding members only. */
  foundingBonuses: [
    "1:1 app plan call",
    "Personal review of your App Store listing before you submit",
    "Priority feedback on calls",
    "Starter code",
    "App Store submission checklist",
    "Design checklist",
  ],

  /** The short version, beside the buttons. */
  guaranteeShort: "Full refund within 14 days",
  guarantee:
    "Full refund within 14 days, no questions asked. Buy before January 1 and your 14 days start on January 1, when the course does.",
};

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: offer.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
