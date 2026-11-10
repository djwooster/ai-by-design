import { offer } from "@/lib/content/offer";

export type Faq = { id: string; question: string; answer: string };

export const faq: Faq[] = [
  {
    id: "code",
    question: "Do I need to know how to code?",
    answer: "No. You need an idea, a Mac and the patience to work through each phase. Claude Code writes the code; the course teaches you to direct it and to know when it's wrong.",
  },
  {
    id: "mac",
    question: "What do I need to get started?",
    answer: "A Mac, a paid Claude plan with Claude Code, and an Apple Developer account ($99 a year, paid to Apple) by the time you submit.",
  },
  {
    id: "start",
    question: "When does the course start?",
    answer: "Founding members join now. The course and the live calls start on January 1, 2027.",
  },
  {
    id: "calls",
    question: "How do the live calls work?",
    answer: `${offer.liveCallsPerWeek} calls a week in Skool: Q&A, members' app reviews and live builds. Every call is recorded, so you can catch up anytime.`,
  },
  {
    id: "skool",
    question: "Why do I check out on Skool?",
    answer: "The course, the community and the live calls all live in Skool, so you join and pay there. One account for everything, and the app keeps you in the loop between calls.",
  },
  {
    id: "subscription",
    question: "Is it a subscription?",
    answer: `Not for founding members. One payment of $${offer.foundingPrice} gets you lifetime membership: ${offer.course}, every course I add after it, the community and the live calls. From January 1, 2027, new members pay $${offer.launchPrice} a month.`,
  },
  {
    id: "refund",
    question: "What if the course doesn't launch?",
    answer: offer.guarantee,
  },
  {
    id: "app",
    question: "What kind of app will I build?",
    answer: "A productivity iOS app of your own idea: a timer, a tracker, a planner, whatever you'd use every day. You take it from idea to App Store submission with the same Method I used for FocusMode.",
  },
];
