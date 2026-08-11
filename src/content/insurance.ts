export type CoverageTopic = Readonly<{
  title: string;
  description: string;
}>;

export type InsuranceCategory = Readonly<{
  id: "home" | "auto" | "business";
  title: string;
  eyebrow: string;
  href: string;
  summary: string;
  topics: readonly CoverageTopic[];
}>;

export const insuranceCategories = [
  {
    id: "home",
    title: "Home and Property",
    eyebrow: "Personal insurance",
    href: "/personal-insurance/home",
    summary:
      "Review the place you call home, the belongings inside it, and the liability questions that come with everyday life.",
    topics: [
      {
        title: "Primary homes",
        description:
          "Talk through the building, personal property, temporary living costs, and liability needs that may apply.",
      },
      {
        title: "Condos and rentals",
        description:
          "Consider the parts you own, the belongings you keep, and the protection a lease or association may require.",
      },
      {
        title: "Mobile and seasonal homes",
        description:
          "Ask MSIA which options are currently available for the property type and location.",
      },
    ],
  },
  {
    id: "auto",
    title: "Auto and Recreation",
    eyebrow: "Personal insurance",
    href: "/personal-insurance/auto-recreation",
    summary:
      "Bring vehicles, drivers, usage, and recreational equipment into one clear coverage conversation.",
    topics: [
      {
        title: "Everyday vehicles",
        description:
          "Review drivers, vehicles, liability choices, physical damage, and the way each vehicle is used.",
      },
      {
        title: "Recreational vehicles",
        description:
          "Discuss motorcycles, watercraft, campers, and other recreation without assuming product availability.",
      },
      {
        title: "Connected protection",
        description:
          "See how auto questions fit alongside home, personal liability, and the rest of the household.",
      },
    ],
  },
  {
    id: "business",
    title: "Business Insurance",
    eyebrow: "Commercial insurance",
    href: "/business-insurance",
    summary:
      "Start with how the business operates, then organize the property, people, vehicles, and liability questions around it.",
    topics: [
      {
        title: "Operations",
        description:
          "Describe what the business does, where work happens, and which contracts or clients shape its insurance needs.",
      },
      {
        title: "Property and equipment",
        description:
          "Review the locations, tools, inventory, and equipment the business depends on.",
      },
      {
        title: "People, vehicles, and liability",
        description:
          "Bring employee, vehicle, customer, and professional-risk questions into a coordinated review.",
      },
    ],
  },
] as const satisfies readonly InsuranceCategory[];

export const personalInsuranceCategories = insuranceCategories.filter(
  (category) => category.id !== "business",
);
