import type { ApprovedContent } from "@/content/types";

export const availabilityCopy = {
  value:
    "Coverage options and availability vary by product and location. Contact MSIA for current details.",
  status: "approved",
  source: "design-contract",
} as const satisfies ApprovedContent<string>;

export const agencyContent = {
  fullName: {
    value: "Mountain State Insurance Agency",
    status: "approved",
    source: "user",
  },
  shortName: {
    value: "MSIA",
    status: "approved",
    source: "user",
  },
  ownerName: {
    value: "Robert Hoff",
    status: "approved",
    source: "user",
  },
  ownerRole: {
    value: "Owner",
    status: "approved",
    source: "user",
  },
  promise: {
    value:
      "Independent insurance guidance, real people who answer questions, and a clear place to start.",
    status: "approved",
    source: "design-contract",
  },
  availability: availabilityCopy,
  observed: {
    address: {
      value: "1600 E Interstate Avenue, Suite 4, Bismarck, ND 58503",
      status: "observed",
      source: "current-site",
    },
    mainPhone: {
      value: "701-425-1614",
      status: "observed",
      source: "current-site",
    },
    teamNames: {
      value: ["Michael Babel", "Valerie Babel"],
      status: "observed",
      source: "current-site",
    },
    relationship: {
      value: "Mountain State Financial Group relationship language",
      status: "draft",
      source: "design-contract",
    },
  },
} as const satisfies Record<string, unknown>;
