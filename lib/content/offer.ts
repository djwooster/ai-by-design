export const offer = {
  course: "Ship Your App with Claude Code",
  promise:
    "Design, build and ship a productivity iOS app to the App Store with Claude Code, following the AI by Design Method.",
  cta: "Join on Skool",
  /** Sits under the main buttons so the hop to Skool isn't a surprise. */
  checkoutNote: "You'll check out on Skool, where the course and community live.",

  /** The Skool checkout. Until it's set, every founding CTA points at the offer section. */
  checkoutUrl: "https://www.skool.com/ai-by-design/about" as string | null,

  /** Monthly Skool membership: every course, the community and the calls. DJ raises it as the course grows. */
  price: 79,
  currency: "USD",
  launchDate: "2027-01-01",

  /**
   * Founding bonuses: the first `total` members, until `closes`. `remaining`
   * shows on the site only when it's a real number DJ has set from Skool;
   * leave it null rather than guess.
   */
  foundingSpots: {
    total: 25,
    closes: "Dec 31",
    remaining: null as number | null,
  },

  liveCallsPerWeek: 2,

  includes: [
    "Ship Your App with Claude Code, and every course I add after it",
    "2 live calls a week with DJ from Jan 1, 2027: Q&A, members' app reviews, live builds",
    "Every call recorded",
    "The community in Skool",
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
  guaranteeShort: "Cancel anytime · 30-day full refund",
  guarantee:
    "Cancel anytime from Skool. If it isn't worth it, ask within 30 days and you get every dollar back. Join before January 1 and your 30 days start on January 1, when the course does.",
};

/** "$79/mo" */
export function formatMonthly() {
  return `${formatPrice(offer.price)}/mo`;
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: offer.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
