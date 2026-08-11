# MSIA Production Integration Handoff

Status: **architecture boundary only — no production adapter is implemented**

The application currently injects deterministic in-memory mock implementations
of the contracts in `src/lib/integrations/contracts.ts`. They make no external
requests and do not persist data. A matching TypeScript method signature is not
production readiness: each future adapter requires product ownership, vendor and
data contracts, threat modeling, privacy/legal approval, authorization design,
operational monitoring, incident response, and end-to-end testing.

## Contract map

| Contract and methods | Future real system and data | Security, privacy, and operational expectations |
| --- | --- | --- |
| `PoliciesProvider.list` | Agency-management system (AMS), policy administration system, or approved aggregation API; authoritative policy identity, named insured, carrier, term, status, products, limits, and display-safe summaries. | Authenticated client-to-policy authorization; least-privilege read scopes; tenant isolation; field minimization/redaction; encryption; audit logs; freshness/source labels; reconciliation and outage handling. |
| `DocumentsProvider.list`, `request` | Approved document-management/AMS repository and document-generation/request workflow; policy documents, ID cards, certificates, metadata, version, and request status. | Object-level authorization; malware scanning for any future upload; encrypted storage/transport; time-limited download links; retention/legal hold; download/request audit; document classification; no public object URLs. |
| `ClaimsProvider.list`, `report` | Carrier claims platform, claims aggregator, or approved AMS handoff; claim identifiers/status plus carefully scoped incident intake. | Step-up identity where required; policy authorization; sensitive-data minimization; secure evidence channel; consent/notices; fraud and duplicate controls; immutable receipt/audit; authoritative submission confirmation; emergency/outage escalation. |
| `PaymentsProvider.summary`, `routeToCarrier` | Carrier billing API or independently verified carrier portal directory; balance, due date, billing status, and safe carrier handoff. | MSIA must not handle card/bank data unless separately approved for PCI scope; verified destinations; anti-phishing controls; short-lived signed handoff where needed; amount/source freshness; transaction reconciliation; no “paid” status without authoritative confirmation. |
| `MessagingProvider.list`, `send` | Approved secure messaging service, CRM, or AMS activity stream; thread membership, message body, attachments only if separately designed, timestamps, delivery state, and retention metadata. | Authenticated participants; conversation-level authorization; encryption; content/attachment scanning; retention and legal discovery; staff routing/SLA; delivery receipts; abuse controls; auditability and incident response. |
| `SchedulingProvider.slots`, `reserve` | Approved scheduling platform tied to staff calendars, appointment types, locations/time zones, capacity, and reservation state. | Minimal contact data; calendar privacy; authenticated or verified guest booking policy; race-safe reservations; confirmation/cancellation controls; consent and retention; staff ownership; timezone/DST correctness; abuse/rate controls. |
| `AuthProvider.status` | Approved identity provider and client-account enrollment/recovery service. The current contract deliberately reports `productionConnected: false`; a real auth design may require a versioned contract change. | Phishing-resistant MFA where appropriate; secure sessions/cookies; CSRF protection; account-to-client proofing; role and tenant claims; lockout/recovery; session revocation; audit/alerts; support and incident procedures; penetration testing. |
| `AgencyManagementProvider.listServiceRequests`, `submitServiceRequest` | AMS/CRM workflow for policy questions, changes, certificates, ownership, assignment, status, notes, and authoritative completion. | Client/policy authorization; server-side validation; dual control or staff approval for coverage-impacting actions; idempotency; audit history; legally correct effective-date language; retention; notification and escalation; never imply a request changed coverage. |
| `CarrierPortalProvider.routes` | Business-owned directory or carrier integration registry for claims, payments, and service destinations by policy/carrier/product/jurisdiction. | Appointment and destination verification; approved trademark/link use; anti-open-redirect allowlist; ownership and review cadence; availability monitoring; safe fallback; no credentials embedded in URLs or client code. |
| `LeadRoutingProvider.preview` | CRM, approved email/work queue, or AMS lead intake for quote, contact, and referral requests; consent, contact details, general need, source, assignment, and disposition. | Approved privacy notice and consent; data minimization; spam/bot and abuse controls; encryption; least-privilege staff access; routing and response ownership; retention/deletion; duplicate handling; audit trail; no sensitive insurance/payment/health data in a general lead path. |

## Adapter-wide requirements

Before any real adapter is added:

1. Name the system of record, vendor, business owner, technical owner, security
   owner, privacy/legal approver, and support escalation for the adapter.
2. Document the API/version, data dictionary, source of truth, identifiers,
   authorization rules, rate limits, timeouts, retry/idempotency policy, and
   unavailable/degraded behavior.
3. Complete vendor due diligence, contractual/data-processing terms, data-flow
   and threat models, secrets management, environment separation, key rotation,
   logging/redaction, monitoring, alerting, backup/recovery, retention/deletion,
   and incident-response plans.
4. Keep credentials and secrets out of source, browser bundles, logs,
   `.env.example`, and the handoff archive. Use an approved secret store only
   after deployment is separately authorized.
5. Add contract, authorization, negative-path, privacy, security, load,
   accessibility, browser, integration, and production-like end-to-end tests.
   Test data must be synthetic and isolated from production.
6. Preserve truthful states: an accepted request is not a bound policy change, a
   routed payment is not a paid invoice, and a generated preview is not an
   authoritative carrier/agency record.
7. Version contracts when real-system semantics cannot safely satisfy the
   current mock shape. Do not force production data into a misleading demo
   response.

## Production acceptance evidence

Each adapter needs approved architecture and runbooks, passing security and
privacy reviews, test evidence in a production-like environment, vendor and
credential readiness, monitoring dashboards/alerts, rollback or kill-switch
instructions, data-reconciliation evidence, and a named release approver. Until
then, keep the current mock provider wired and the production capability labeled
unavailable.
