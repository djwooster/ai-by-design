import { formatPrice, offer } from "@/lib/content/offer";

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
    answer: "A Mac, an iPhone, a paid Claude plan with Claude Code, and an Apple Developer account ($99 a year, paid to Apple) by the time you submit.",
  },
  {
    id: "start",
    question: "When does the course start?",
    answer: "January 1, 2027. The kickoff call, Module 1 and the live calls all start that day, and the full course is live February 1. Join before then and you're in the community now, with updates as the course comes together.",
  },
  {
    id: "price",
    question: "How much is it?",
    answer: `The community is free. The course is ${formatPrice(offer.foundingPrice)}, one time, for the first ${offer.foundingSpots.total} founding members, with lifetime access and the founding bonuses. After December 31, or once those ${offer.foundingSpots.total} seats are gone, it's ${formatPrice(offer.launchPrice)}. ${offer.guarantee}`,
  },
  {
    id: "calls",
    question: "How do the live calls work?",
    answer: `${offer.liveCallsPerWeek} calls a week in Skool from January 1, 2027, for everyone who has the course: Q&A, members' app reviews and live builds. Every call is recorded, so you can catch up anytime.`,
  },
  {
    id: "skool",
    question: "How do I join?",
    answer: `Join the AI by Design community on Skool. It's free and you're in right away. Then open the Classroom and unlock ${offer.course} for ${formatPrice(offer.foundingPrice)}. The course, the community and the calls all live there, in one account.`,
  },
  {
    id: "app",
    question: "What kind of app will I build?",
    answer: "A productivity iOS app of your own idea: a timer, a tracker, a planner, whatever you'd use every day. You take it from idea to App Store submission with the same Method I used for FocusMode.",
  },
];
