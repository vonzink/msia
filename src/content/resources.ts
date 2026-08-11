export type FaqItem = Readonly<{
  question: string;
  answer: string;
}>;

export const publicFaqs = [
  {
    question: "Can coverage be started through this website?",
    answer:
      "No. This demonstration cannot bind, change, cancel, or renew coverage. An authorized MSIA representative must confirm any real insurance action.",
  },
  {
    question: "Which products and locations are available?",
    answer:
      "Coverage options and availability vary by product and location. Contact MSIA for current details.",
  },
  {
    question: "What should I share when I request a quote?",
    answer:
      "Start with a general description of what you want to protect and how MSIA may contact you. Do not enter sensitive personal, payment, health, policy, or claim information into this demo.",
  },
  {
    question: "Can I report a claim or make a payment here?",
    answer:
      "Not in this demonstration. The Client Service Center explains the future service paths and how to contact an authorized representative or carrier for real help.",
  },
] as const satisfies readonly FaqItem[];

export const servicePreviewItems = [
  {
    title: "Claims guidance",
    description:
      "Understand the next step without suggesting that a claim can be filed through this demo.",
    href: "/service/claims",
  },
  {
    title: "Payments",
    description:
      "Find the future carrier-routing path without collecting payment details or making a payment.",
    href: "/service/payments",
  },
  {
    title: "Policy questions",
    description:
      "See how service requests will be organized while keeping every coverage action offline.",
    href: "/service/policy-changes",
  },
] as const;
