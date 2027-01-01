import type {
  DemoClaim,
  DemoDocument,
  DemoPolicy,
} from "@/lib/integrations/types";

function freezeItems<T extends object>(
  items: readonly T[],
): readonly Readonly<T>[] {
  return Object.freeze(items.map((item) => Object.freeze({ ...item })));
}

const policies = freezeItems<DemoPolicy>([
  {
    id: "DEMO-HOME-1042",
    label: "Sample Home Policy",
    policyType: "home",
    carrierLabel: "Sample Home Carrier",
    effectiveDate: "2026-02-01",
    renewalDate: "2027-02-01",
    status: "active-demo",
  },
  {
    id: "DEMO-AUTO-2087",
    label: "Sample Auto Policy",
    policyType: "auto",
    carrierLabel: "Sample Auto Carrier",
    effectiveDate: "2026-05-15",
    renewalDate: "2026-11-15",
    status: "renewal-demo",
  },
  {
    id: "DEMO-BIZ-3114",
    label: "Sample Business Policy",
    policyType: "business",
    carrierLabel: "Sample Business Carrier",
    effectiveDate: "2026-04-01",
    renewalDate: "2027-04-01",
    status: "active-demo",
  },
]);

const documents = freezeItems<DemoDocument>([
  {
    id: "DEMO-DOC-501",
    policyId: "DEMO-HOME-1042",
    label: "Sample home declarations",
    kind: "declarations",
    updatedAt: "2026-07-22",
  },
  {
    id: "DEMO-DOC-502",
    policyId: "DEMO-AUTO-2087",
    label: "Sample auto ID card",
    kind: "id-card",
    updatedAt: "2026-08-01",
  },
  {
    id: "DEMO-DOC-503",
    policyId: "DEMO-BIZ-3114",
    label: "Sample certificate",
    kind: "certificate",
    updatedAt: "2026-07-10",
  },
]);

const claims = freezeItems<DemoClaim>([
  {
    id: "DEMO-CLAIM-701",
    policyId: "DEMO-HOME-1042",
    label: "Sample weather claim",
    occurredAt: "2026-06-18",
    status: "review-demo",
  },
  {
    id: "DEMO-CLAIM-702",
    policyId: "DEMO-AUTO-2087",
    label: "Sample glass claim",
    occurredAt: "2026-03-04",
    status: "closed-demo",
  },
]);

const billing = Object.freeze({
  amountLabel: "$146.00 sample premium",
  dueDate: "2026-09-15",
  status: "Sample payment due",
});

const messages = freezeItems([
  {
    id: "DEMO-MSG-801",
    sender: "MSIA sample service team",
    body: "Your fictional auto renewal review is ready.",
    sentAt: "2026-08-03",
  },
  {
    id: "DEMO-MSG-802",
    sender: "Sample Client",
    body: "Thank you for the fictional coverage summary.",
    sentAt: "2026-08-04",
  },
]);

const appointmentSlots = Object.freeze([
  "Tuesday, September 15 at 10:00 AM",
  "Wednesday, September 16 at 2:30 PM",
  "Friday, September 18 at 9:00 AM",
] as const);

const serviceRequests = freezeItems([
  {
    id: "DEMO-REQUEST-901",
    label: "Sample vehicle update",
    status: "Demo review",
  },
  {
    id: "DEMO-REQUEST-902",
    label: "Sample certificate question",
    status: "Demo complete",
  },
]);

const carrierRoutes = freezeItems([
  {
    id: "DEMO-ROUTE-CLAIMS",
    carrierLabel: "Sample Home Carrier",
    purpose: "claims" as const,
  },
  {
    id: "DEMO-ROUTE-PAYMENTS",
    carrierLabel: "Sample Auto Carrier",
    purpose: "payments" as const,
  },
  {
    id: "DEMO-ROUTE-SERVICE",
    carrierLabel: "Sample Business Carrier",
    purpose: "service" as const,
  },
]);

export const demoFixtures = Object.freeze({
  policies,
  documents,
  claims,
  billing,
  messages,
  appointmentSlots,
  serviceRequests,
  carrierRoutes,
});
