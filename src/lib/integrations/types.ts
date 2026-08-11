export type DemoScenario = "success" | "empty" | "unavailable" | "error";

export type DemoResult<T> =
  | { status: "success"; data: T; demoReference: string }
  | { status: "empty"; data: null }
  | { status: "unavailable"; data: null; reason: string }
  | { status: "error"; data: null; message: string };

export type DemoPolicy = Readonly<{
  id: string;
  label: string;
  policyType: "home" | "auto" | "business";
  carrierLabel: string;
  effectiveDate: string;
  renewalDate: string;
  status: "active-demo" | "renewal-demo";
}>;

export type DemoDocument = Readonly<{
  id: string;
  policyId: string;
  label: string;
  kind: "declarations" | "id-card" | "certificate" | "policy";
  updatedAt: string;
}>;

export type DemoClaim = Readonly<{
  id: string;
  policyId: string;
  label: string;
  occurredAt: string;
  status: "received-demo" | "review-demo" | "closed-demo";
}>;
