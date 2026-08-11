import type {
  DemoClaim,
  DemoDocument,
  DemoPolicy,
  DemoResult,
  DemoScenario,
} from "@/lib/integrations/types";

export interface PoliciesProvider {
  list(scenario?: DemoScenario): Promise<DemoResult<readonly DemoPolicy[]>>;
}

export interface DocumentsProvider {
  list(scenario?: DemoScenario): Promise<DemoResult<readonly DemoDocument[]>>;
  request(kind: DemoDocument["kind"]): Promise<DemoResult<{ label: string }>>;
}

export interface ClaimsProvider {
  list(scenario?: DemoScenario): Promise<DemoResult<readonly DemoClaim[]>>;
  report(
    input: Readonly<{
      policyId: string;
      incidentType: string;
      occurredAt: string;
    }>,
  ): Promise<DemoResult<{ label: string }>>;
}

export interface PaymentsProvider {
  summary(
    scenario?: DemoScenario,
  ): Promise<
    DemoResult<
      Readonly<{ amountLabel: string; dueDate: string; status: string }>
    >
  >;
  routeToCarrier(): Promise<DemoResult<{ label: string }>>;
}

export interface MessagingProvider {
  list(
    scenario?: DemoScenario,
  ): Promise<
    DemoResult<
      readonly Readonly<{
        id: string;
        sender: string;
        body: string;
        sentAt: string;
      }>[]
    >
  >;
  send(body: string): Promise<DemoResult<{ label: string }>>;
}

export interface SchedulingProvider {
  slots(scenario?: DemoScenario): Promise<DemoResult<readonly string[]>>;
  reserve(slot: string): Promise<DemoResult<{ label: string }>>;
}

export interface AuthProvider {
  status(): Promise<
    DemoResult<Readonly<{ productionConnected: false; label: string }>>
  >;
}

export interface AgencyManagementProvider {
  listServiceRequests(
    scenario?: DemoScenario,
  ): Promise<
    DemoResult<
      readonly Readonly<{ id: string; label: string; status: string }>[]
    >
  >;
  submitServiceRequest(
    input: Readonly<{
      kind: "policy-change" | "certificate" | "question";
      summary: string;
    }>,
  ): Promise<DemoResult<{ label: string }>>;
}

export interface CarrierPortalProvider {
  routes(scenario?: DemoScenario): Promise<
    DemoResult<
      readonly Readonly<{
        id: string;
        carrierLabel: string;
        purpose: "claims" | "payments" | "service";
      }>[]
    >
  >;
}

export interface LeadRoutingProvider {
  preview(
    input: Readonly<{
      kind: "quote" | "contact" | "referral";
      summary: string;
    }>,
  ): Promise<DemoResult<{ label: string }>>;
}

export interface MockProviders {
  policies: PoliciesProvider;
  documents: DocumentsProvider;
  claims: ClaimsProvider;
  payments: PaymentsProvider;
  messaging: MessagingProvider;
  scheduling: SchedulingProvider;
  auth: AuthProvider;
  agencyManagement: AgencyManagementProvider;
  carrierPortal: CarrierPortalProvider;
  leadRouting: LeadRoutingProvider;
}
