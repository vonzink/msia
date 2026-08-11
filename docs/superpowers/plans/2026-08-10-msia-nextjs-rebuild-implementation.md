# MSIA Next.js Website Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium, accessible MSIA marketing website and clearly labeled client-service demo using a greenfield Next.js application with mock-only integration boundaries.

**Architecture:** Public pages are server-rendered from typed, approval-aware content modules. Interactive quote, service, and portal experiences depend on typed provider contracts backed only by deterministic in-memory mock providers; no workflow persists or transmits visitor data. The public site and demo portal share one tokenized design system while using distinct editorial and application shells.

**Tech Stack:** Next.js App Router, React, TypeScript strict mode, Tailwind CSS, next/font with Archivo and Source Sans 3, Zod, Vitest, React Testing Library, axe-compatible accessibility checks, and Playwright.

## Global Constraints

- Work only in `/Users/zacharyzink/Documents/Codex/2026-08-10/this/work/msia-nextjs-site`.
- Preserve `docs/superpowers/specs/2026-08-10-msia-nextjs-rebuild-design.md` and this plan.
- Do not deploy, modify the live WordPress site, change DNS, or configure production credentials.
- Every portal, policy, claim, payment, document, message, appointment, quote, and service action is a demo stub.
- Never store demo submissions in cookies, local storage, session storage, files, databases, analytics, logs, or third-party services.
- File controls may expose filename and size metadata to the current component only; never read or transmit file bytes.
- Do not publish unapproved carrier names, carrier logos, licensed-state claims, awards, testimonials, ownership history, response promises, or MSFG relationship language.
- Use `#123F37`, `#A9D8E6`, `#C9A15B`, `#F7F8F4`, `#18211F`, and `#FFFFFF` as the named design tokens.
- Use Archivo for display typography and Source Sans 3 for body and interface typography through `next/font`.
- All workflows must expose loading, empty, validation, success, unavailable, and safe error states.
- `/demo` routes must be excluded from indexing and display a persistent Demo Experience banner.
- Coverage cannot be represented as bound, changed, canceled, renewed, paid, or claimed through the application.
- Preserve the five current URLs through canonical routes or permanent redirects.
- Test 360 x 800, 768 x 1024, 1280 x 800, and 1440 x 900 viewports.
- Make an atomic commit after each task and do not combine unrelated changes.

## Planned File Structure

```text
src/
  app/
    (public)/
      about/page.tsx
      accessibility/page.tsx
      business-insurance/page.tsx
      client-login/page.tsx
      contact/page.tsx
      insurance-companies/page.tsx
      personal-insurance/
        auto-recreation/page.tsx
        home/page.tsx
        page.tsx
      privacy/page.tsx
      referrals/page.tsx
      resources/page.tsx
      service/
        claims/page.tsx
        payments/page.tsx
        policy-changes/page.tsx
        page.tsx
      terms/page.tsx
      layout.tsx
      page.tsx
    demo/
      appointments/page.tsx
      claims/page.tsx
      documents/page.tsx
      messages/page.tsx
      payments/page.tsx
      policies/page.tsx
      profile/page.tsx
      renewals/page.tsx
      service-requests/page.tsx
      layout.tsx
      page.tsx
    globals.css
    layout.tsx
    not-found.tsx
    robots.ts
    sitemap.ts
  components/
    demo/
    forms/
    public/
    states/
    ui/
  content/
    agency.ts
    insurance.ts
    navigation.ts
    resources.ts
    types.ts
  lib/
    demo/
      disclosures.ts
      fixtures.ts
      providers.ts
      scenarios.ts
    integrations/
      contracts.ts
      types.ts
    validation/
      forms.ts
    metadata.ts
    utils.ts
  test/
    setup.ts
tests/
  e2e/
  fixtures/
  screenshots/
docs/
  verification/
```

## Design Contract Coverage

| Design requirement | Implementing tasks |
|---|---|
| Product thesis, goals, audiences, and non-goals | Tasks 2-6 and Global Constraints |
| Complete public information architecture and legacy routes | Tasks 4-6, 8, and 11 |
| Local Protection Desk visual system and signature hero | Tasks 3, 4, 5, and 9 |
| Approval-aware agency, product, carrier, and team content | Tasks 2, 5, and 11 |
| Focused component architecture | Tasks 3-6 and 8-10 |
| Typed integration boundaries and deterministic mocks | Tasks 2, 7, 9, and 10 |
| Safe forms and non-persistent data flow | Tasks 6, 7, 10, and 12 |
| Production-login boundary and unmistakable demo access | Tasks 8 and 9 |
| Insurance disclosures and full workflow state coverage | Tasks 6-10 |
| Accessibility and responsive behavior | Tasks 3, 6, 8-10, and 12 |
| SEO, noindex behavior, redirects, and performance | Tasks 3, 4, 11, and 12 |
| Unit, component, browser, visual, and non-mutation tests | Tasks 1-12 |
| Verification record and non-deployed final handoff | Tasks 12 and 13 |

---

### Task 1: Scaffold the application and verification harness

**Files:**

- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `eslint.config.mjs`
- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Create: `src/test/setup.ts`
- Create: `src/lib/utils.ts`
- Create: `src/lib/utils.test.ts`
- Preserve: `docs/superpowers/specs/2026-08-10-msia-nextjs-rebuild-design.md`
- Preserve: `docs/superpowers/plans/2026-08-10-msia-nextjs-rebuild-implementation.md`

**Interfaces:**

- Produces: `cn(...inputs: ClassValue[]): string` for deterministic class merging.
- Produces: npm scripts `dev`, `build`, `lint`, `typecheck`, `format`, `format:check`, `test`, `test:watch`, `test:e2e`, and `test:lighthouse`.

- [ ] **Step 1: Create the Next.js baseline without overwriting the existing Git history or docs**

Run:

```bash
cd /Users/zacharyzink/Documents/Codex/2026-08-10/this/work/msia-nextjs-site
scaffold_dir=$(mktemp -d "${TMPDIR:-/tmp}/msia-nextjs-XXXXXX")
npx create-next-app@latest "$scaffold_dir" --typescript --tailwind --eslint --app --src-dir --import-alias '@/*' --use-npm --yes
rsync -a --exclude '.git' "$scaffold_dir"/ ./
```

Expected: the repository contains a runnable App Router application and the existing `docs/` files still exist.

- [ ] **Step 2: Install the approved runtime and test dependencies**

Run:

```bash
npm install zod clsx tailwind-merge lucide-react
npm install --save-dev vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @axe-core/playwright prettier prettier-plugin-tailwindcss @playwright/test @lhci/cli
npx playwright install chromium
```

Expected: package installation exits 0 and the lockfile is updated.

- [ ] **Step 3: Add test scripts and the Vitest setup**

Set the scripts to these exact commands:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "test:lighthouse": "lhci autorun"
  }
}
```

Create `vitest.config.ts`:

```ts
import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
```

Create `src/test/setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
```

Create the baseline `playwright.config.ts`:

```ts
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL: "http://127.0.0.1:3407", trace: "on-first-retry" },
  webServer: {
    command: "PORT=3407 npm run dev",
    url: "http://127.0.0.1:3407",
    reuseExistingServer: !process.env.CI,
  },
});
```

- [ ] **Step 4: Write the failing utility test**

Create `src/lib/utils.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn", () => {
  it("resolves conflicting Tailwind utilities", () => {
    expect(cn("px-2", false && "hidden", "px-4")).toBe("px-4");
  });
});
```

- [ ] **Step 5: Run the test to verify it fails for the expected reason**

Run: `npm test -- src/lib/utils.test.ts`

Expected: FAIL because `cn` does not yet exist or does not merge Tailwind conflicts.

- [ ] **Step 6: Implement `cn`**

Create `src/lib/utils.ts`:

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 7: Run baseline verification**

Run:

```bash
npm test -- src/lib/utils.test.ts
npm run lint
npm run typecheck
npm run build
```

Expected: every command exits 0.

- [ ] **Step 8: Commit the baseline**

```bash
git add package.json package-lock.json next.config.ts tsconfig.json eslint.config.mjs vitest.config.ts playwright.config.ts src
git commit -m "chore: scaffold MSIA Next.js application"
```

---

### Task 2: Create approval-aware content and demo domain types

**Files:**

- Create: `src/content/types.ts`
- Create: `src/content/agency.ts`
- Create: `src/content/insurance.ts`
- Create: `src/content/navigation.ts`
- Create: `src/content/resources.ts`
- Create: `src/content/content.test.ts`
- Create: `src/lib/integrations/types.ts`

**Interfaces:**

- Produces: `ApprovalStatus`, `ApprovedContent<T>`, `publicValue`, `agencyContent`, `insuranceCategories`, `publicNavigation`, and demo entity types.
- Consumers: all public pages, metadata, and mock providers in later tasks.

- [ ] **Step 1: Write tests that reject unapproved production content**

Create `src/content/content.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { publicValue } from "@/content/types";

describe("publicValue", () => {
  it("returns approved content", () => {
    expect(publicValue({ value: "Bismarck", status: "approved", source: "user" })).toBe("Bismarck");
  });

  it("withholds observed and draft content from production", () => {
    expect(publicValue({ value: "Sample carrier", status: "observed", source: "current-site" })).toBeNull();
    expect(publicValue({ value: "Award claim", status: "draft", source: "design-contract" })).toBeNull();
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test -- src/content/content.test.ts`

Expected: FAIL because the content types do not exist.

- [ ] **Step 3: Implement approval-aware content types**

Create `src/content/types.ts`:

```ts
export type ApprovalStatus = "approved" | "observed" | "draft";

export type ApprovedContent<T> = Readonly<{
  value: T;
  status: ApprovalStatus;
  source: "user" | "current-site" | "design-contract";
}>;

export function publicValue<T>(content: ApprovedContent<T>): T | null {
  return content.status === "approved" ? content.value : null;
}
```

Create `src/lib/integrations/types.ts` with exact exported types:

```ts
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
```

- [ ] **Step 4: Add typed agency, insurance, navigation, and resource content**

Use the approved public values from the design contract. Store observed values with `status: "observed"`; do not render them through `publicValue` in production. Use neutral approved copy for state and carrier availability:

```ts
export const availabilityCopy = {
  value: "Coverage options and availability vary by product and location. Contact MSIA for current details.",
  status: "approved",
  source: "design-contract",
} as const;
```

Define navigation labels and hrefs exactly as the routes in the design contract.

- [ ] **Step 5: Run content tests and type checking**

Run:

```bash
npm test -- src/content/content.test.ts
npm run typecheck
```

Expected: PASS.

- [ ] **Step 6: Commit the content model**

```bash
git add src/content src/lib/integrations/types.ts
git commit -m "feat: add approval-aware MSIA content model"
```

---

### Task 3: Implement the Local Protection Desk design system and public shell

**Files:**

- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`
- Create: `src/app/(public)/layout.tsx`
- Create: `src/components/public/site-header.tsx`
- Create: `src/components/public/mobile-navigation.tsx`
- Create: `src/components/public/site-footer.tsx`
- Create: `src/components/public/public-shell.test.tsx`
- Create: `src/components/ui/button.tsx`
- Create: `src/components/ui/container.tsx`
- Create: `src/components/ui/status-chip.tsx`

**Interfaces:**

- Consumes: `publicNavigation` and `cn`.
- Produces: `SiteHeader`, `SiteFooter`, `Button`, `Container`, and `StatusChip`.

- [ ] **Step 1: Write shell tests**

Create `src/components/public/public-shell.test.tsx` that asserts:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "@/components/public/site-header";

describe("SiteHeader", () => {
  it("exposes primary navigation and client-service actions", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("navigation", { name: /primary/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /request a quote/i })).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: /client login/i })).toHaveAttribute("href", "/client-login");
  });
});
```

- [ ] **Step 2: Run the shell test to verify failure**

Run: `npm test -- src/components/public/public-shell.test.tsx`

Expected: FAIL because `SiteHeader` does not exist.

- [ ] **Step 3: Implement fonts, tokens, and global behavior**

In `src/app/layout.tsx`, load `Archivo` and `Source_Sans_3` through `next/font/google`, expose `--font-display` and `--font-body`, set metadata defaults, and render a skip link before page content.

In `src/app/globals.css`, define these root variables exactly:

```css
:root {
  --pine: #123f37;
  --prairie: #a9d8e6;
  --wheat: #c9a15b;
  --paper: #f7f8f4;
  --ink: #18211f;
  --white: #ffffff;
  --focus: #0b6e99;
}
```

Add base focus styles, reduced-motion overrides, controlled text widths, and no horizontal overflow.

- [ ] **Step 4: Implement the accessible public shell**

Build desktop and mobile navigation with semantic buttons, `aria-expanded`, Escape handling, focus return, and the approved routes. The header must keep Request a Quote and Client Login distinct. The footer must include service, contact, legal, and demo disclosure links without publishing observed-only facts.

- [ ] **Step 5: Run shell and accessibility checks**

Run:

```bash
npm test -- src/components/public/public-shell.test.tsx
npm run lint
npm run typecheck
```

Expected: PASS.

- [ ] **Step 6: Commit the design system and shell**

```bash
git add src/app src/components/public src/components/ui
git commit -m "feat: add Local Protection Desk design system"
```

---

### Task 4: Build the homepage and signature coverage-file hero

**Files:**

- Delete: `src/app/page.tsx` generated by create-next-app before adding the grouped homepage route
- Create: `src/app/(public)/page.tsx`
- Create: `src/components/public/coverage-file-hero.tsx`
- Create: `src/components/public/coverage-category-card.tsx`
- Create: `src/components/public/service-action-card.tsx`
- Create: `src/components/public/home-page.test.tsx`

**Interfaces:**

- Consumes: approved insurance categories and shared UI primitives.
- Produces: `CoverageFileHero`, `CoverageCategoryCard`, and `ServiceActionCard`.

- [ ] **Step 1: Write the homepage test**

Test for one H1, links to Personal Insurance, Business Insurance, Request a Quote, Client Service, and Explore Demo Portal, plus three hero files labeled Home, Auto, and Business.

```tsx
expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
expect(screen.getByText("Home coverage file")).toBeInTheDocument();
expect(screen.getByText("Auto coverage file")).toBeInTheDocument();
expect(screen.getByText("Business coverage file")).toBeInTheDocument();
expect(screen.getByRole("link", { name: /explore demo portal/i })).toHaveAttribute("href", "/demo");
```

- [ ] **Step 2: Run the homepage test to verify failure**

Run: `npm test -- src/components/public/home-page.test.tsx`

Expected: FAIL because the homepage components do not exist.

- [ ] **Step 3: Implement the hero and homepage sections**

Delete the generated `src/app/page.tsx` so it cannot conflict with `src/app/(public)/page.tsx`. Use the approved headline theme: independent coverage, real people, and a clear place to start. Build the layered Home, Auto, and Business coverage files with CSS transforms, meaningful policy-style labels, responsive stacking, and a motion-reduced static state. Do not use generic statistics, gradients, or unapproved awards.

Include:

- Hero with Request a Quote and Explore Client Services.
- Personal and Business coverage paths.
- A three-step “Start, review, protect” explanation where the sequence is genuine.
- Client Service Center preview.
- Local relationship statement using only approved neutral language.
- FAQ preview.
- Final contact CTA.

- [ ] **Step 4: Verify homepage behavior**

Run:

```bash
npm test -- src/components/public/home-page.test.tsx
npm run lint
npm run typecheck
```

Expected: PASS.

- [ ] **Step 5: Commit the homepage**

```bash
git add src/app/'(public)'/page.tsx src/components/public
git commit -m "feat: build MSIA homepage experience"
```

---

### Task 5: Build the public insurance, resource, about, and carrier-shell pages

**Files:**

- Create: public page files listed under `src/app/(public)` in the planned structure, excluding forms and service workflow pages handled later.
- Create: `src/components/public/faq-accordion.tsx`
- Create: `src/components/public/team-card.tsx`
- Create: `src/components/public/trust-statement.tsx`
- Create: `src/components/public/public-routes.test.tsx`

**Interfaces:**

- Consumes: approved content modules and public shell.
- Produces: all informational public routes and reusable `FAQAccordion`, `TeamCard`, and `TrustStatement`.

- [ ] **Step 1: Write route-content tests**

Create table-driven tests that render each page and assert its required H1 and primary path:

```ts
const expectedPages = [
  ["Personal Insurance", "/personal-insurance"],
  ["Home and Property", "/personal-insurance/home"],
  ["Auto and Recreation", "/personal-insurance/auto-recreation"],
  ["Business Insurance", "/business-insurance"],
  ["Insurance Companies", "/insurance-companies"],
  ["Resources and FAQs", "/resources"],
  ["About MSIA", "/about"],
] as const;
```

Also assert that the carrier page contains no historical carrier names from the inventory and that state availability uses the approved neutral availability sentence.

- [ ] **Step 2: Run the public-route tests to verify failure**

Run: `npm test -- src/components/public/public-routes.test.tsx`

Expected: FAIL because the pages do not exist.

- [ ] **Step 3: Implement the public informational pages**

Each route must have one H1, unique metadata, clear next actions, and cross-links that reflect user intent. The About page may identify Robert Hoff as owner because the user supplied that fact. It may list Michael and Valerie only as current-site-observed draft content in local development; production rendering must omit them until their content status becomes approved.

The carrier page must explain the future purpose of carrier claims, payments, and portal links without showing unapproved names or logos.

- [ ] **Step 4: Verify informational routes**

Run:

```bash
npm test -- src/components/public/public-routes.test.tsx
npm run lint
npm run typecheck
```

Expected: PASS.

- [ ] **Step 5: Commit the informational pages**

```bash
git add src/app/'(public)' src/components/public src/content
git commit -m "feat: add MSIA public information architecture"
```

---

### Task 6: Implement safe public quote, contact, and referral demos

**Files:**

- Create: `src/lib/validation/forms.ts`
- Create: `src/lib/validation/forms.test.ts`
- Create: `src/components/forms/form-field.tsx`
- Create: `src/components/forms/error-summary.tsx`
- Create: `src/components/forms/demo-form-notice.tsx`
- Create: `src/components/forms/demo-confirmation.tsx`
- Create: `src/components/forms/quote-request-form.tsx`
- Create: `src/components/forms/contact-form.tsx`
- Create: `src/components/forms/referral-form.tsx`
- Create: `src/components/forms/public-forms.test.tsx`
- Create: `src/app/(public)/contact/page.tsx`
- Create: `src/app/(public)/referrals/page.tsx`

**Interfaces:**

- Produces: `quoteSchema`, `contactSchema`, `referralSchema`, and the three public demo forms.
- All submit handlers return `{ status: "demo-success"; reference: string }` and clear current component state.

- [ ] **Step 1: Write schema tests**

Create tests that reject empty names, malformed email addresses, unsupported file metadata, and sensitive-looking policy/payment fields. Use this safe file-metadata schema:

```ts
const fileMetadataSchema = z.object({
  name: z.string().min(1).max(120),
  size: z.number().int().nonnegative().max(10_000_000),
  type: z.enum(["application/pdf", "image/jpeg", "image/png"]),
});
```

- [ ] **Step 2: Run schema tests to verify failure**

Run: `npm test -- src/lib/validation/forms.test.ts`

Expected: FAIL because the schemas do not exist.

- [ ] **Step 3: Implement Zod schemas and deterministic references**

Use explicit field length limits and no fields for Social Security numbers, dates of birth, payment credentials, government IDs, or full policy numbers. Create this function and inject the clock in tests:

```ts
export function createDemoReference(
  prefix: "QUOTE" | "CONTACT" | "REFERRAL",
  now: () => Date = () => new Date(),
): string {
  return `DEMO-${prefix}-${now().toISOString().replace(/\D/g, "").slice(0, 14)}`;
}
```

- [ ] **Step 4: Write component tests for disclosure and non-persistence**

Assert that each form:

- Displays “Demonstration only”.
- Warns against entering sensitive information.
- Announces validation errors.
- Shows “No information was sent or stored” after valid submission.
- Clears entered values after confirmation.
- Does not invoke `fetch`, `localStorage`, or `sessionStorage`.

- [ ] **Step 5: Implement forms and public form pages**

Use client-side state only. If a file is selected, immediately map it to `{ name, size, type }` and discard the `File` reference before invoking the demo result. Do not add API routes or Server Actions.

- [ ] **Step 6: Verify public forms**

Run:

```bash
npm test -- src/lib/validation/forms.test.ts src/components/forms/public-forms.test.tsx
npm run lint
npm run typecheck
```

Expected: PASS.

- [ ] **Step 7: Commit public forms**

```bash
git add src/lib/validation src/components/forms src/app/'(public)'/contact src/app/'(public)'/referrals
git commit -m "feat: add safe public demo forms"
```

---

### Task 7: Define integration contracts and deterministic mock providers

**Files:**

- Create: `src/lib/integrations/contracts.ts`
- Create: `src/lib/demo/fixtures.ts`
- Create: `src/lib/demo/scenarios.ts`
- Create: `src/lib/demo/providers.ts`
- Create: `src/lib/demo/providers.test.ts`
- Create: `src/lib/demo/disclosures.ts`

**Interfaces:**

- Consumes: entity and result types from `src/lib/integrations/types.ts`.
- Produces: typed contracts and `mockProviders` used by every demo portal route.

- [ ] **Step 1: Write provider contract tests**

Test that success returns sample data and a `DEMO-` reference, empty returns `data: null`, unavailable returns a reason, error returns a safe message, and no provider calls `fetch`.

```ts
const result = await mockProviders.policies.list("success");
expect(result.status).toBe("success");
if (result.status === "success") {
  expect(result.data).toHaveLength(3);
  expect(result.demoReference).toMatch(/^DEMO-/);
}
expect(globalThis.fetch).not.toHaveBeenCalled();
```

- [ ] **Step 2: Run provider tests to verify failure**

Run: `npm test -- src/lib/demo/providers.test.ts`

Expected: FAIL because providers do not exist.

- [ ] **Step 3: Define provider contracts**

Export these exact interfaces from `contracts.ts`:

```ts
export interface PoliciesProvider {
  list(scenario?: DemoScenario): Promise<DemoResult<readonly DemoPolicy[]>>;
}

export interface DocumentsProvider {
  list(scenario?: DemoScenario): Promise<DemoResult<readonly DemoDocument[]>>;
  request(kind: DemoDocument["kind"]): Promise<DemoResult<{ label: string }>>;
}

export interface ClaimsProvider {
  list(scenario?: DemoScenario): Promise<DemoResult<readonly DemoClaim[]>>;
  report(input: Readonly<{ policyId: string; incidentType: string; occurredAt: string }>): Promise<DemoResult<{ label: string }>>;
}

export interface PaymentsProvider {
  summary(scenario?: DemoScenario): Promise<DemoResult<Readonly<{ amountLabel: string; dueDate: string; status: string }>>>;
  routeToCarrier(): Promise<DemoResult<{ label: string }>>;
}

export interface MessagingProvider {
  list(scenario?: DemoScenario): Promise<DemoResult<readonly Readonly<{ id: string; sender: string; body: string; sentAt: string }>[]>>;
  send(body: string): Promise<DemoResult<{ label: string }>>;
}

export interface SchedulingProvider {
  slots(scenario?: DemoScenario): Promise<DemoResult<readonly string[]>>;
  reserve(slot: string): Promise<DemoResult<{ label: string }>>;
}

export interface AuthProvider {
  status(): Promise<DemoResult<Readonly<{ productionConnected: false; label: string }>>>;
}

export interface AgencyManagementProvider {
  listServiceRequests(scenario?: DemoScenario): Promise<DemoResult<readonly Readonly<{ id: string; label: string; status: string }>[]>>;
  submitServiceRequest(input: Readonly<{ kind: "policy-change" | "certificate" | "question"; summary: string }>): Promise<DemoResult<{ label: string }>>;
}

export interface CarrierPortalProvider {
  routes(scenario?: DemoScenario): Promise<DemoResult<readonly Readonly<{ id: string; carrierLabel: string; purpose: "claims" | "payments" | "service" }>[]>>;
}

export interface LeadRoutingProvider {
  preview(input: Readonly<{ kind: "quote" | "contact" | "referral"; summary: string }>): Promise<DemoResult<{ label: string }>>;
}
```

- [ ] **Step 4: Implement fixtures and mock providers**

Use fictional labels such as “Sample Home Carrier” and “Sample Auto Carrier.” Every policy identifier must start with `DEMO-`. Freeze fixture objects and never derive them from user input.

Implement scenario resolution with a 180 ms default simulated latency that is bypassed under `NODE_ENV === "test"`.
`DemoScenario` intentionally excludes `loading`; components render `LoadingState` while a provider promise is pending, then render the returned success, empty, unavailable, or error result.

- [ ] **Step 5: Add canonical disclosures**

Export immutable disclosure copy for quote, claim, payment, policy change, document, message, appointment, and login states. Each disclosure must name the exact action that did not occur.

- [ ] **Step 6: Verify mock-provider behavior**

Run:

```bash
npm test -- src/lib/demo/providers.test.ts
npm run typecheck
```

Expected: PASS.

- [ ] **Step 7: Commit provider boundaries**

```bash
git add src/lib/integrations src/lib/demo
git commit -m "feat: add mock insurance integration providers"
```

---

### Task 8: Build the Client Service Center and production-login boundary

**Files:**

- Create: `src/app/(public)/service/page.tsx`
- Create: `src/app/(public)/service/claims/page.tsx`
- Create: `src/app/(public)/service/payments/page.tsx`
- Create: `src/app/(public)/service/policy-changes/page.tsx`
- Create: `src/app/(public)/client-login/page.tsx`
- Create: `src/components/public/service-action-card.tsx`
- Create: `src/components/public/client-service.test.tsx`

**Interfaces:**

- Consumes: canonical disclosures and public shell.
- Produces: service routing pages and a login boundary with `Client Login` and `Explore Demo Portal` as distinct actions.

- [ ] **Step 1: Write client-service tests**

Assert that:

```tsx
expect(screen.getByRole("heading", { name: /client login/i })).toBeInTheDocument();
expect(screen.queryByLabelText(/password/i)).not.toBeInTheDocument();
expect(screen.getByRole("link", { name: /explore demo portal/i })).toHaveAttribute("href", "/demo");
expect(screen.getByText(/integration is not connected/i)).toBeInTheDocument();
```

Also assert that claims and payments pages provide agency/carrier guidance without claiming a live filing or payment connection.

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test -- src/components/public/client-service.test.tsx`

Expected: FAIL because service routes do not exist.

- [ ] **Step 3: Implement service pages and login boundary**

Use task-oriented cards for claims, payments, policy changes, documents, certificates, questions, and appointments. The production login section must contain no fake credential form. Provide direct contact guidance using only approved content and a separate demo entry.

- [ ] **Step 4: Verify service routes**

Run:

```bash
npm test -- src/components/public/client-service.test.tsx
npm run lint
npm run typecheck
```

Expected: PASS.

- [ ] **Step 5: Commit the service center**

```bash
git add src/app/'(public)'/service src/app/'(public)'/client-login src/components/public
git commit -m "feat: add MSIA client service center"
```

---

### Task 9: Build the demo portal shell and read-only experiences

**Files:**

- Create: `src/app/demo/layout.tsx`
- Create: `src/app/demo/page.tsx`
- Create: `src/app/demo/policies/page.tsx`
- Create: `src/app/demo/documents/page.tsx`
- Create: `src/app/demo/renewals/page.tsx`
- Create: `src/app/demo/profile/page.tsx`
- Create: `src/components/demo/demo-portal-shell.tsx`
- Create: `src/components/demo/demo-portal-navigation.tsx`
- Create: `src/components/demo/demo-banner.tsx`
- Create: `src/components/demo/sample-client-header.tsx`
- Create: `src/components/demo/policy-summary-card.tsx`
- Create: `src/components/demo/document-row.tsx`
- Create: `src/components/demo/renewal-timeline.tsx`
- Create: `src/components/states/loading-state.tsx`
- Create: `src/components/states/empty-state.tsx`
- Create: `src/components/states/unavailable-state.tsx`
- Create: `src/components/states/error-state.tsx`
- Create: `src/components/demo/demo-readonly.test.tsx`

**Interfaces:**

- Consumes: `mockProviders`, demo types, and design primitives.
- Produces: responsive demo shell and policies, documents, renewals, and profile routes.

- [ ] **Step 1: Write demo-shell tests**

Assert persistent Demo Experience text, sample-client labeling, navigation to every approved demo route, no logout/auth claims, and scenario-specific state components.

```tsx
expect(screen.getByText(/demo experience/i)).toBeVisible();
expect(screen.getByText(/sample client/i)).toBeVisible();
expect(screen.getByRole("link", { name: /policies/i })).toHaveAttribute("href", "/demo/policies");
expect(screen.getByRole("link", { name: /documents/i })).toHaveAttribute("href", "/demo/documents");
```

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test -- src/components/demo/demo-readonly.test.tsx`

Expected: FAIL because the demo shell does not exist.

- [ ] **Step 3: Implement responsive portal shell**

Desktop uses a restrained application sidebar; mobile uses an accessible drawer. Preserve the public brand while switching to denser task-oriented spacing. Add a persistent top banner and include `noindex` metadata for the entire `/demo` segment.

- [ ] **Step 4: Implement read-only demo pages**

Render deterministic fixture data through provider results. Add scenario controls only in development mode through a query parameter validated against `DemoScenario`. Production builds default to `success` and do not display developer controls.

Document rows use buttons that return a demo confirmation; they do not generate or download files.

- [ ] **Step 5: Verify read-only demo pages**

Run:

```bash
npm test -- src/components/demo/demo-readonly.test.tsx
npm run lint
npm run typecheck
```

Expected: PASS.

- [ ] **Step 6: Commit the demo shell**

```bash
git add src/app/demo src/components/demo src/components/states
git commit -m "feat: add demo client portal foundation"
```

---

### Task 10: Implement interactive demo claims, payments, service, messages, and appointments

**Files:**

- Create: `src/app/demo/claims/page.tsx`
- Create: `src/app/demo/payments/page.tsx`
- Create: `src/app/demo/service-requests/page.tsx`
- Create: `src/app/demo/messages/page.tsx`
- Create: `src/app/demo/appointments/page.tsx`
- Create: `src/components/demo/claim-timeline.tsx`
- Create: `src/components/demo/billing-summary.tsx`
- Create: `src/components/demo/service-request-status.tsx`
- Create: `src/components/demo/message-thread.tsx`
- Create: `src/components/demo/appointment-card.tsx`
- Create: `src/components/forms/claim-report-demo-form.tsx`
- Create: `src/components/forms/payment-routing-demo-form.tsx`
- Create: `src/components/forms/policy-change-demo-form.tsx`
- Create: `src/components/forms/certificate-request-demo-form.tsx`
- Create: `src/components/forms/secure-message-demo-form.tsx`
- Create: `src/components/forms/appointment-demo-form.tsx`
- Create: `src/components/demo/demo-workflows.test.tsx`

**Interfaces:**

- Consumes: mock provider contracts, shared form components, and canonical disclosures.
- Produces: every approved interactive demo workflow.

- [ ] **Step 1: Write workflow tests**

For each workflow, assert the exact non-action statement after valid submission:

- Claim: “No claim was filed.”
- Payment: “No payment was made and no payment details were collected.”
- Policy change: “No coverage was changed, bound, canceled, or renewed.”
- Certificate/document: “No document was requested, created, or downloaded.”
- Message: “No message was sent or stored.”
- Appointment: “No appointment was scheduled.”

Spy on `fetch`, storage APIs, and console output containing submitted values; all must remain unused.

- [ ] **Step 2: Run workflow tests to verify failure**

Run: `npm test -- src/components/demo/demo-workflows.test.tsx`

Expected: FAIL because workflows do not exist.

- [ ] **Step 3: Implement workflow forms and result states**

Use schema validation and mock providers only. Each form includes its disclosure before the first field, disables duplicate submission during simulated loading, focuses the confirmation heading on success, and exposes retry from safe errors.

Do not collect payment numbers, government identifiers, full policy numbers, medical details, or file bytes.

- [ ] **Step 4: Verify all demo workflows**

Run:

```bash
npm test -- src/components/demo/demo-workflows.test.tsx
npm run lint
npm run typecheck
```

Expected: PASS.

- [ ] **Step 5: Commit interactive demo workflows**

```bash
git add src/app/demo src/components/demo src/components/forms
git commit -m "feat: add interactive client-service demos"
```

---

### Task 11: Add legal drafts, metadata, robots, sitemap, redirects, and not-found behavior

**Files:**

- Create: `src/app/(public)/privacy/page.tsx`
- Create: `src/app/(public)/terms/page.tsx`
- Create: `src/app/(public)/accessibility/page.tsx`
- Create: `src/app/robots.ts`
- Create: `src/app/sitemap.ts`
- Create: `src/app/not-found.tsx`
- Create: `src/lib/metadata.ts`
- Create: `src/lib/metadata.test.ts`
- Modify: `next.config.ts`

**Interfaces:**

- Produces: `createPageMetadata`, public sitemap, demo noindex rules, and permanent legacy redirects.

- [ ] **Step 1: Write metadata and redirect tests**

Test unique titles, canonical URLs, omission of unapproved terms from descriptions, exclusion of `/demo` from sitemap, and exact redirects:

```ts
expect(legacyRedirects).toContainEqual({
  source: "/what-we-insure/",
  destination: "/personal-insurance",
  permanent: true,
});
expect(legacyRedirects).toContainEqual({
  source: "/get-started-with-mountain-state-insurance-agency/",
  destination: "/referrals",
  permanent: true,
});
```

- [ ] **Step 2: Run tests to verify failure**

Run: `npm test -- src/lib/metadata.test.ts`

Expected: FAIL because metadata helpers and redirects do not exist.

- [ ] **Step 3: Implement legal draft pages**

Privacy and Terms pages must display “Draft for legal approval before production use.” They must accurately describe the local demo behavior and avoid claiming regulatory completeness. Accessibility provides a commitment, supported features, and an approved contact path or neutral contact-page link.

- [ ] **Step 4: Implement SEO and compatibility behavior**

Create metadata for each public page, Organization/LocalBusiness JSON-LD using approved fields only, sitemap without demo routes, robots rules disallowing `/demo`, and permanent redirects for legacy routes. Export the redirect array from `next.config.ts` so the test imports the exact values used by Next.js:

```ts
export const legacyRedirects = [
  { source: "/what-we-insure/", destination: "/personal-insurance", permanent: true },
  { source: "/contact/", destination: "/contact", permanent: true },
  { source: "/about/", destination: "/about", permanent: true },
  {
    source: "/get-started-with-mountain-state-insurance-agency/",
    destination: "/referrals",
    permanent: true,
  },
] as const;
```

- [ ] **Step 5: Verify metadata and build**

Run:

```bash
npm test -- src/lib/metadata.test.ts
npm run lint
npm run typecheck
npm run build
```

Expected: PASS.

- [ ] **Step 6: Commit SEO and legal behavior**

```bash
git add src/app src/lib/metadata.ts src/lib/metadata.test.ts next.config.ts
git commit -m "feat: add legal drafts and search metadata"
```

---

### Task 12: Add end-to-end, accessibility, responsive, and non-mutation verification

**Files:**

- Create: `tests/e2e/public-site.spec.ts`
- Create: `tests/e2e/demo-portal.spec.ts`
- Create: `tests/e2e/accessibility.spec.ts`
- Create: `tests/e2e/responsive.spec.ts`
- Create: `tests/e2e/non-mutation.spec.ts`
- Modify: `playwright.config.ts`
- Create: `lighthouserc.cjs`
- Create: `docs/verification/MSIA-REBUILD-VERIFICATION.md`

**Interfaces:**

- Consumes: completed public and demo routes.
- Produces: reproducible browser verification and a handoff record.

- [ ] **Step 1: Configure Playwright**

Use Chromium, start `npm run dev` on an unused localhost port, retain traces on first retry, and define projects for:

```ts
const viewports = {
  mobile: { width: 360, height: 800 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1280, height: 800 },
  wide: { width: 1440, height: 900 },
} as const;
```

- [ ] **Step 2: Write public journey tests**

Verify navigation, the three coverage files, quote validation and demo success, all public routes, and the four legacy URL outcomes.

- [ ] **Step 3: Write demo portal journey tests**

Visit every `/demo` route, verify the persistent demo banner, exercise every workflow, and assert each exact non-action confirmation from Task 10.

- [ ] **Step 4: Write accessibility tests**

Run axe against Home, Personal Insurance, Business Insurance, Service Center, Contact, Client Login, Demo Dashboard, Demo Policies, and one interactive demo form. Assert no serious or critical violations. Add explicit keyboard tests for skip navigation, mobile navigation, accordions, dialogs, and form error focus.

- [ ] **Step 5: Write responsive tests**

At every required viewport, assert `document.documentElement.scrollWidth <= window.innerWidth`, take full-page screenshots of Home, Service Center, and Demo Dashboard, and verify portal records use stacked layouts on mobile.

- [ ] **Step 6: Write non-mutation tests**

Intercept all requests. Permit document, script, style, font, image, and localhost framework traffic. Fail if a demo interaction issues POST, PUT, PATCH, or DELETE or contacts a non-local host.

- [ ] **Step 7: Run the full quality gate**

Create `lighthouserc.cjs`:

```js
module.exports = {
  ci: {
    collect: {
      startServerCommand: "PORT=3417 npm run start",
      startServerReadyPattern: "Ready",
      url: [
        "http://localhost:3417/",
        "http://localhost:3417/personal-insurance",
        "http://localhost:3417/business-insurance",
        "http://localhost:3417/service",
      ],
      numberOfRuns: 1,
      settings: { preset: "desktop" },
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.85 }],
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "categories:best-practices": ["error", { minScore: 0.95 }],
        "categories:seo": ["error", { minScore: 0.95 }],
      },
    },
    upload: { target: "filesystem", outputDir: "tests/lighthouse" },
  },
};
```

Add `tests/lighthouse/` to `.gitignore`. Performance findings are warnings that must be inspected and corrected when caused by application code. Accessibility, best-practices, and SEO thresholds are blocking.

Run:

```bash
npm run format
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
npm run test:lighthouse
```

Expected: every command exits 0 with no skipped critical journey.

- [ ] **Step 8: Perform visual review**

Open the latest Playwright screenshots and inspect every required viewport for clipping, overlap, broken assets, unreadable type, inconsistent spacing, misleading demo labels, and generic component-library styling. Fix each defect and rerun the affected tests and screenshots.

- [ ] **Step 9: Write the verification record**

Record:

- Date and commit SHA.
- Exact commands and exit status.
- Routes exercised.
- Viewports reviewed.
- Confirmation that no external mutations occurred.
- Known production integrations that remain intentionally absent.
- Legal and business facts still requiring approval.

- [ ] **Step 10: Commit verification coverage**

```bash
git add tests playwright.config.ts lighthouserc.cjs .gitignore docs/verification
git commit -m "test: verify MSIA rebuild end to end"
```

---

### Task 13: Prepare the verified handoff without deploying

**Files:**

- Create: `README.md`
- Create: `.env.example`
- Create: `docs/CONTENT-APPROVALS.md`
- Create: `docs/INTEGRATION-HANDOFF.md`
- Create: `docs/RELEASE-CHECKLIST.md`
- Create: `/Users/zacharyzink/Documents/Codex/2026-08-10/this/outputs/msia-nextjs-site/` as the final copied deliverable only after verification passes.

**Interfaces:**

- Produces: complete local setup, content approval, integration, verification, and future release instructions.

- [ ] **Step 1: Write handoff documentation**

README must include exact install, development, test, build, and demo-scenario commands. `.env.example` contains comments and no values because the stub release requires no environment variables.

`CONTENT-APPROVALS.md` must list the unresolved facts from the design contract. `INTEGRATION-HANDOFF.md` maps every provider contract to the future real system it expects. `RELEASE-CHECKLIST.md` prohibits deployment until legal content, business facts, forms, privacy, security, integration credentials, and production tests are approved.

- [ ] **Step 2: Run the final clean verification**

Run from a clean working tree candidate:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
npm run test:lighthouse
git diff --check
```

Expected: every command exits 0.

- [ ] **Step 3: Commit handoff documentation**

```bash
git add README.md .env.example docs
git commit -m "docs: add MSIA rebuild handoff"
```

- [ ] **Step 4: Confirm the source tree is clean and identify the exact revision**

Run:

```bash
git status --short
git rev-parse HEAD
```

Expected: no status output and one commit SHA.

- [ ] **Step 5: Copy the verified deliverable**

Create the exact destination and copy tracked files without Git internals, dependencies, build output, test artifacts, caches, or real environment files:

```bash
destination=/Users/zacharyzink/Documents/Codex/2026-08-10/this/outputs/msia-nextjs-site
if [ -e "$destination" ]; then
  test -d "$destination"
  test -z "$(find "$destination" -mindepth 1 -maxdepth 1 -print -quit)"
else
  mkdir -p "$destination"
fi
git archive --format=tar HEAD | tar -xf - -C "$destination"
```

Expected: the command stops rather than overwriting a non-empty destination; otherwise the destination contains the tracked verified source and documentation only.

- [ ] **Step 6: Verify the copied handoff**

Run:

```bash
test -f /Users/zacharyzink/Documents/Codex/2026-08-10/this/outputs/msia-nextjs-site/package.json
test -f /Users/zacharyzink/Documents/Codex/2026-08-10/this/outputs/msia-nextjs-site/README.md
test -f /Users/zacharyzink/Documents/Codex/2026-08-10/this/outputs/msia-nextjs-site/docs/verification/MSIA-REBUILD-VERIFICATION.md
```

Expected: all checks exit 0.

## Phase Approval Gates

Execute the plan in three approval-gated phases:

1. **Public foundation:** Tasks 1-6. Stop after fresh verification and visual review of the public site. Present screenshots, commands, results, and commit SHAs for approval.
2. **Client service demo:** Tasks 7-10. Stop after fresh verification and visual review of every portal route and workflow. Present screenshots, non-mutation evidence, commands, results, and commit SHAs for approval.
3. **Release hardening and handoff:** Tasks 11-13. Stop after the final clean verification and copied handoff. Do not deploy.

Do not begin the next phase without explicit user approval.
