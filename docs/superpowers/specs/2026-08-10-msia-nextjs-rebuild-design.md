# MSIA Next.js Website Rebuild Design

Status: Approved design contract

Approved by the user on August 10, 2026 after separate review of the platform, information architecture, feature scope, visual direction, technical architecture, safety boundaries, and verification requirements.

## 1. Purpose

Build a greenfield Next.js website for Mountain State Insurance Agency (MSIA) that combines a high-quality independent-agency marketing site with a realistic demonstration of modern client self-service.

The initial release is a safe demonstration. All portal, policy, claims, payment, document, messaging, scheduling, and service capabilities are stubs. The build must look and behave like a coherent product without claiming that unavailable insurance operations are live.

Build workspace:

`/Users/zacharyzink/Documents/Codex/2026-08-10/this/work/msia-nextjs-site`

Final verified handoff:

`/Users/zacharyzink/Documents/Codex/2026-08-10/this/outputs/msia-nextjs-site`

## 2. Product thesis

MSIA should feel like a local protection desk: people who know their clients, paired with a single clear place to understand coverage and request service.

The homepage thesis is direct and human rather than promotional. It should communicate:

- Independent insurance guidance.
- Real local people who answer questions.
- Clear paths for personal insurance, business insurance, quotes, and existing-client service.
- A preview of convenient digital service without misrepresenting demo functionality as live.

## 3. Goals

1. Make it immediately clear what MSIA does and who it serves.
2. Provide intuitive navigation to personal insurance, business insurance, quotes, claims, payments, and client service.
3. Demonstrate the best client-service experience MSIA could later integrate.
4. Protect visitors from accidentally treating a demo as a live insurance, payment, claim, or document system.
5. Centralize business facts so uncertain content can be approved and updated without changing components.
6. Preserve the five current public URLs through equivalent routes or redirects.
7. Meet a high quality floor for accessibility, responsive behavior, SEO, performance, testing, and maintainability.

## 4. Non-goals for the stub release

The stub release will not:

- Authenticate real clients.
- Store accounts, sessions, policies, claims, messages, appointments, or personal data.
- Send leads or messages to staff, a CRM, or an agency-management system.
- Upload or retain file contents.
- Process payments or collect payment credentials.
- Bind, modify, cancel, or renew insurance coverage.
- File or update real claims.
- Promise carrier appointments, licensed states, awards, or testimonials that have not received business approval.
- Provide an administration panel or production CMS.

## 5. Audiences

Primary audiences:

- Prospective personal-lines clients.
- Prospective small-business and commercial clients.
- Current clients looking for service help.
- Referral partners.

Secondary audiences:

- People evaluating MSIA's local credibility and team.
- Future content editors and developers.
- Staff evaluating which demo capabilities should become real integrations.

## 6. Information architecture

Public routes:

- `/` - Home
- `/personal-insurance` - Personal Insurance overview
- `/personal-insurance/home` - Home, condo, renters, mobile, and seasonal home
- `/personal-insurance/auto-recreation` - Auto and recreational coverage
- `/business-insurance` - Business Insurance overview
- `/insurance-companies` - Carrier resources shell; no unapproved carrier claims
- `/service` - Client Service Center
- `/service/claims` - Claims guidance and demo reporting flow
- `/service/payments` - Payment guidance and carrier-routing demo
- `/service/policy-changes` - Demo policy-change requests
- `/resources` - Resources and FAQs
- `/about` - Agency and team
- `/contact` - Contact and request-a-quote form
- `/referrals` - Referral-partner form
- `/client-login` - Production integration-pending explanation and demo entry point
- `/privacy` - Draft privacy disclosure stating that the local demo does not transmit or retain submitted data; it remains visibly marked for legal approval and production replacement
- `/terms` - Draft demo limitations and coverage-not-bound notice; it remains visibly marked for legal approval and production replacement
- `/accessibility` - Accessibility commitment and contact path

Demo portal routes:

- `/demo` - Demo dashboard
- `/demo/policies` - Sample policy summaries
- `/demo/documents` - Sample documents and ID cards
- `/demo/claims` - Sample claims and demo reporting
- `/demo/payments` - Sample billing and carrier-payment routing
- `/demo/service-requests` - Sample policy-change and certificate requests
- `/demo/messages` - Sample secure-message experience
- `/demo/renewals` - Sample renewal timeline and reminders
- `/demo/appointments` - Sample appointment scheduling
- `/demo/profile` - Sample preferences and contact details

Legacy compatibility:

- `/what-we-insure/` permanently redirects to `/personal-insurance`.
- `/contact/` permanently redirects to the canonical `/contact` route.
- `/about/` permanently redirects to the canonical `/about` route.
- `/get-started-with-mountain-state-insurance-agency/` redirects to `/referrals`.
- The homepage remains `/`.

## 7. Core user journeys

### 7.1 New personal-insurance prospect

1. Lands on Home.
2. Understands the agency's independent and local value.
3. Selects Personal Insurance.
4. Reviews coverage categories and plain-language FAQs.
5. Starts Request a Quote.
6. Completes validated demo fields.
7. Receives an explicit demo confirmation stating that no information was sent and no coverage was bound.

### 7.2 New business prospect

1. Lands on Business Insurance.
2. Reviews common business needs without unsupported carrier or industry-specialty claims.
3. Starts a business quote inquiry.
4. Receives the same safe demo confirmation.

### 7.3 Current client needing help

1. Opens Client Service Center.
2. Chooses claims, payments, documents, policy changes, certificates, or questions.
3. Sees the integration-pending production path and an optional demo path.
4. Explores the demo without authenticating or entering real information.

### 7.4 Demo portal exploration

1. Selects Explore Demo Portal.
2. Sees a persistent Demo Experience banner and sample-client identity.
3. Navigates realistic policies, documents, claims, payments, requests, messages, renewals, and appointments.
4. Every action returns a deterministic demo result and reiterates that nothing was submitted, stored, paid, bound, or changed.

## 8. Visual direction: Local Protection Desk

The design combines local-agency warmth with the clarity of a modern insurance service center.

### 8.1 Signature element

The homepage hero contains a layered coverage-file composition. Home, Auto, and Business policy cards visually join into one protected portfolio. The cards use meaningful insurance labels and status details rather than generic statistics.

This is the primary expressive element. Other decoration remains restrained.

### 8.2 Color system

- Deep Pine: `#123F37` - primary brand, navigation, headings, high-emphasis surfaces.
- Prairie Blue: `#A9D8E6` - calm informational accents and service states.
- Wheat Gold: `#C9A15B` - limited emphasis, focus details, and key visual highlights.
- Paper: `#F7F8F4` - main warm neutral background.
- Ink: `#18211F` - primary copy.
- White: `#FFFFFF` - cards and contrast surfaces.

All token combinations must meet WCAG contrast requirements for their intended text size.

### 8.3 Typography

Use Archivo for display typography and Source Sans 3 for body and interface typography through `next/font`. Policy labels and utility metadata use Source Sans 3 in a compact weight and spacing treatment rather than adding an unnecessary third family.

The selected fonts must:

- Render reliably through the Next.js font pipeline.
- Support the required weights without layout shift.
- Remain legible at small mobile sizes.
- Avoid the appearance of a generic corporate template.

### 8.4 Layout

- Public pages use spacious editorial sections with clear content hierarchy.
- Insurance categories use comparison-friendly cards without excessive equal-sized grids.
- The service center bridges the editorial public site and the application-like portal.
- The demo portal uses a disciplined sidebar or compact mobile navigation, clear page titles, status chips, data summaries, and task-oriented panels.
- Desktop width is generous but line length remains controlled.
- Mobile layouts prioritize calls, quote requests, claims, and service tasks.

### 8.5 Photography and assets

Use authentic agency-owned brand assets and current team imagery where available. Any interim photography must be stored locally, documented, and visibly replaceable in the content model. Do not depend on remote hotlinked images.

Do not publish unapproved carrier logos, award badges, or testimonial attribution.

### 8.6 Motion

- One controlled hero entrance sequence.
- Subtle hover and focus feedback on coverage files and service cards.
- Short transitions for portal navigation, drawers, and confirmation states.
- No continuous decorative animation.
- Respect `prefers-reduced-motion` and preserve complete usability with motion disabled.

## 9. Content rules and known facts

All agency facts live in typed content modules with explicit approval metadata.

Directly supplied by the user:

- Brand: Mountain State Insurance Agency / MSIA.
- Owner: Robert Hoff. A biography, photo, license details, and contact details are not yet supplied and must not be invented.

Observed on the current public site and requiring business confirmation before production publication:

- Public brokers currently shown: Michael Babel and Valerie Babel.
- Address currently shown: 1600 E Interstate Avenue, Suite 4, Bismarck, ND 58503.
- Main displayed phone currently shown: 701-425-1614. This requires approval because the existing site's click-to-call target is different.
- Michael email currently shown: `michael.babel@msins.us`.
- Valerie phone currently shown: 701-471-1412.
- Valerie email currently shown: `valerie.babel@msins.us`.

Items that must remain unpublished or use neutral language until approved:

- Complete licensed-state list.
- Carrier appointments and carrier logos.
- Exact product availability by state and carrier.
- Award name, issuer, year, and logo permission.
- Ownership history and a detailed Robert Hoff biography.
- Current testimonial permission and attribution.
- Exact relationship language between MSIA and Mountain State Financial Group.
- Office hours and after-hours process.
- Lead response-time promise.

The public stub may say that product and state availability varies and invite the visitor to contact the agency. It must not infer or invent facts to make sections look complete.

## 10. Component architecture

Public-shell components:

- `SiteHeader`
- `PrimaryNavigation`
- `MobileNavigation`
- `SiteFooter`
- `DemoBanner`
- `CoverageFileHero`
- `CoverageCategoryCard`
- `ServiceActionCard`
- `TrustStatement`
- `TeamCard`
- `FAQAccordion`
- `ContactStrip`
- `LegalNotice`

Form components:

- `QuoteRequestForm`
- `ContactForm`
- `ReferralForm`
- `ClaimReportDemoForm`
- `PaymentRoutingDemoForm`
- `PolicyChangeDemoForm`
- `CertificateRequestDemoForm`
- `SecureMessageDemoForm`
- `AppointmentDemoForm`
- Shared field, validation, error-summary, demo-confirmation, and disclosure components.

Portal components:

- `DemoPortalShell`
- `DemoPortalNavigation`
- `SampleClientHeader`
- `PolicySummaryCard`
- `DocumentRow`
- `ClaimTimeline`
- `BillingSummary`
- `ServiceRequestStatus`
- `MessageThread`
- `RenewalTimeline`
- `AppointmentCard`
- `EmptyState`
- `LoadingState`
- `UnavailableState`
- `ErrorState`

Components must be focused and composable. Page modules assemble content and workflows; they do not contain integration logic.

## 11. Integration architecture

Define typed contracts for:

- `AuthProvider`
- `AgencyManagementProvider`
- `CarrierPortalProvider`
- `ClaimsProvider`
- `PaymentsProvider`
- `DocumentsProvider`
- `MessagingProvider`
- `SchedulingProvider`
- `LeadRoutingProvider`

The initial implementation supplies only mock providers. Each mock provider:

- Uses deterministic local fixture data.
- Never calls an external service.
- Never writes to disk, browser storage, a database, or a third-party endpoint.
- Can simulate loading, empty, success, unavailable, and safe error states.
- Returns a response type compatible with a future real adapter.

Page and component code depends on the contracts, not directly on fixtures.

## 12. Forms and data flow

1. The user enters demonstration data.
2. Client-side and shared schema validation runs.
3. File controls read filename and size metadata only; file bytes are not read or transmitted.
4. A mock provider simulates latency and returns a deterministic result.
5. The interface displays a demo confirmation with a sample reference identifier.
6. The confirmation states that data was not sent or stored and that no payment, claim, policy change, or coverage action occurred.
7. Navigating away clears all entered demo data.

Forms must warn visitors not to enter sensitive personal, payment, health, policy, or claim information into the demo.

## 13. Authentication and demo access

`/client-login` contains two distinct choices:

1. Client Login - presented as an integration-pending production capability. It does not show a fake credential form.
2. Explore Demo Portal - opens the mock experience without authentication.

The demo portal has a persistent, highly visible Demo Experience banner and uses a fictional sample client. It must never resemble a real authenticated session in browser storage, cookies, network behavior, or wording.

## 14. Safety and insurance disclosures

Every quote, claim, payment, policy-change, certificate, message, and document workflow must state that:

- It is a demonstration.
- No information is transmitted or stored.
- Coverage cannot be bound, changed, or canceled through the demo.
- A claim is not filed through the demo.
- A payment is not made through the demo.
- Visitors should contact an authorized MSIA representative or their carrier for real service.

Public contact forms also remain demo-only until an approved routing and privacy implementation exists.

## 15. Error and state design

Each significant workflow must implement:

- Loading state with reserved layout space.
- Empty state that explains the next available action.
- Field-level validation and an accessible error summary.
- Success state with specific demo wording.
- Unavailable state that points to agency contact information.
- Error state that explains what was simulated and how to retry.

Errors use direct language. They do not apologize vaguely or imply that a real insurance transaction partially succeeded.

## 16. Accessibility

Minimum requirements:

- Semantic landmarks and heading hierarchy.
- Skip navigation.
- Complete keyboard operation.
- Visible focus indicators.
- Proper form labels, descriptions, validation associations, and error summaries.
- Screen-reader announcements for async demo results.
- Sufficient text and non-text contrast.
- Touch targets appropriate for mobile.
- Reduced-motion support.
- No meaning conveyed by color alone.
- Accessible dialogs, drawers, menus, accordions, and status indicators.
- Zoom and reflow support through 200 percent.

## 17. Responsive behavior

Test at minimum:

- 360 x 800 mobile.
- 768 x 1024 tablet.
- 1280 x 800 desktop.
- 1440 x 900 wide desktop.

The design must avoid clipped text, horizontal overflow, inaccessible off-canvas content, overlapping fixed elements, and unusable data tables. Portal tables convert to readable stacked records on narrow screens.

## 18. SEO and discovery

- Unique title and description for every public page.
- Canonical URLs.
- Generated sitemap and intentional robots configuration.
- Organization and local-business structured data using only approved facts.
- Social sharing metadata and locally stored share image.
- Descriptive internal links and breadcrumbs where useful.
- Redirects for all current public URLs.
- No indexing of `/demo` routes.
- No unapproved service states, carrier names, awards, or testimonials in visible copy or metadata.

## 19. Performance

- Use Next.js image and font optimization.
- Prefer server-rendered public content.
- Keep client components limited to true interactions.
- Avoid large animation libraries unless the signature hero cannot be implemented cleanly without one.
- Prevent layout shift in imagery, type, portal records, and loading states.
- Keep third-party scripts out of the stub release.

## 20. Testing strategy

Use Vitest, React Testing Library, and an axe-compatible accessibility matcher for unit and component coverage. Use Playwright for end-to-end, responsive, keyboard, and browser verification. If the generated Next.js baseline already includes equivalent maintained tools, retain them only when they satisfy the same acceptance criteria and document the substitution.

Unit tests:

- Content approval filtering.
- Form schemas and safety rules.
- Mock-provider contracts and deterministic responses.
- URL and redirect helpers.

Component tests:

- Navigation and mobile menu.
- Forms, validation, errors, and demo confirmations.
- Portal states.
- Dialog and accordion keyboard behavior.
- Demo and legal disclosures.

End-to-end tests:

- Prospect reaches and completes a demo quote flow.
- Current client reaches the service center and demo portal.
- Demo policy, document, claim, payment, message, request, renewal, and appointment paths render.
- No demo flow sends a network mutation to an external service.
- Legacy URLs resolve correctly.
- Keyboard navigation completes critical journeys.

Visual and browser verification:

- All required viewport sizes.
- Public pages and every demo portal route.
- Loading, empty, success, unavailable, and error states.
- No clipping, overlap, broken assets, or unreadable text.

## 21. Completion commands

Claude Code must identify the package manager selected during project creation and expose scripts for:

- Formatting check.
- Linting.
- Type checking.
- Unit and component tests.
- End-to-end tests.
- Production build.

Completion cannot be claimed until the latest run of each required command succeeds and browser screenshots have been reviewed at the required viewports.

## 22. Acceptance criteria

The build is acceptable when:

1. Every approved public and demo route exists.
2. Navigation works on mobile and desktop.
3. The Local Protection Desk visual system is consistently implemented.
4. The layered coverage-file hero is distinct, legible, responsive, and reduced-motion safe.
5. All client-service capabilities are demonstrable through mock providers.
6. Demo status is unmistakable on every stub workflow.
7. No real data is stored, transmitted, uploaded, paid, bound, changed, or filed.
8. Unapproved business facts are not published or placed in metadata.
9. Legacy URLs resolve to appropriate destinations.
10. Accessibility, responsive, SEO, test, type-check, lint, and production-build gates pass.
11. The final verified project is copied to the announced handoff path with build and verification instructions.

## 23. Implementation boundary

This document approves the design only. It does not authorize replacing the live website, changing DNS, submitting real forms, configuring credentials, integrating production systems, publishing unapproved business facts, or deploying publicly.
