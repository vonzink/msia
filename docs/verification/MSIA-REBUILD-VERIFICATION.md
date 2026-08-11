# MSIA Rebuild Verification

## Verification identity

- Verification date: August 11, 2026
- Application revision verified: `3e04e7853d8613990c1bd9a5b760ed569ea78c5e`
- Canonical production origin: `https://msins.us`
- Browser engine: Chromium via Playwright 1.62.1
- Node application: Next.js 16.3.0

The revision above contains the application behavior under test, including the
browser-proven legacy redirect, accessible demo-drawer fixes, and local social
sharing asset. The Playwright coverage, Lighthouse configuration, and this
verification record are committed after the verified application revision.
This document therefore does not make an impossible self-referential claim
about the verification-coverage commit's own SHA.

## Quality gate

Every required command completed with exit status 0 on August 11, 2026.

| Command | Exit | Result |
| --- | ---: | --- |
| `npm run format` | 0 | Repository formatted with Prettier. |
| `npm run format:check` | 0 | All matched files use Prettier formatting. |
| `npm run lint` | 0 | No ESLint errors. |
| `npm run typecheck` | 0 | No TypeScript errors. |
| `npm test` | 0 | 13 files and 72 tests passed. |
| `npm run build` | 0 | Next.js production build completed; 33 routes/static artifacts were generated. |
| `npm run test:e2e` | 0 | 244 Playwright tests passed across four Chromium projects; no tests were skipped. |
| `npm run test:lighthouse` | 0 | Four desktop Lighthouse runs passed all configured assertions. |
| `git diff --check` | 0 | No whitespace errors. |

## Routes exercised

Public browser journeys covered every public sitemap route:

- `/`
- `/about`
- `/accessibility`
- `/business-insurance`
- `/client-login`
- `/contact`
- `/insurance-companies`
- `/personal-insurance`
- `/personal-insurance/auto-recreation`
- `/personal-insurance/home`
- `/privacy`
- `/referrals`
- `/resources`
- `/service`
- `/service/claims`
- `/service/payments`
- `/service/policy-changes`
- `/terms`

Demo browser journeys covered every demo route:

- `/demo`
- `/demo/policies`
- `/demo/documents`
- `/demo/claims`
- `/demo/payments`
- `/demo/service-requests`
- `/demo/messages`
- `/demo/appointments`
- `/demo/renewals`
- `/demo/profile`

Permanent browser redirects were verified for all four legacy URLs:

- `/what-we-insure/` to `/personal-insurance`
- `/contact/` to `/contact`
- `/about/` to `/about`
- `/get-started-with-mountain-state-insurance-agency/` to `/referrals`

The public journey also verifies primary/mobile navigation, all three coverage
files, quote validation, error focus, and the local demo success state. Demo
journeys verify the persistent demo banner, document preview, claim, payment,
policy-change, certificate, message, and appointment workflows with their exact
non-action confirmations.

## Accessibility and keyboard coverage

Axe ran against Home, Personal Insurance, Business Insurance, Service Center,
Contact, Client Login, Demo Dashboard, Demo Policies, and the interactive Demo
Claims form. No serious or critical violations were reported in the completed
gate. Scans use the site's supported reduced-motion mode so animated content is
measured in its stable rendered state.

Keyboard journeys verify:

- Skip-link focus and movement to main content.
- Public mobile-navigation open, initial focus, Escape close, and focus return.
- FAQ accordion operation with Enter and Space.
- Demo navigation dialog open, initial focus, Escape close, and focus return.
- Invalid-form focus movement to the error summary.

## Responsive and visual review

The four required viewports were exercised:

- Mobile: 360 × 800
- Tablet: 768 × 1024
- Desktop: 1280 × 800
- Wide: 1440 × 900

At each viewport, Home, Service Center, and Demo Dashboard assert that document
width does not exceed viewport width and generate a full-page screenshot. Demo
policy records additionally assert a vertical stacked layout on mobile.

Screenshot artifacts are intentionally transient and ignored by Git:

- `output/playwright/phase3/mobile/{home,service-center,demo-dashboard}.png`
- `output/playwright/phase3/tablet/{home,service-center,demo-dashboard}.png`
- `output/playwright/phase3/desktop/{home,service-center,demo-dashboard}.png`
- `output/playwright/phase3/wide/{home,service-center,demo-dashboard}.png`

All 12 latest screenshots were opened and reviewed. No clipping, unintended
overlap, broken assets, unreadable type, inconsistent spacing, misleading demo
labels, horizontal overflow, or generic component-library styling was found.
The approved layered coverage-file composition remains intentional and keeps
all three file titles legible. Screenshot readiness waits for the final page
heading, and the Next development indicator is disabled so it cannot pollute
review images.

## Social sharing asset

Open Graph and Twitter metadata reference the local
`/msia-social-preview.png` asset with a meaningful alt description. The focused
metadata test verifies the exact canonical URL, 1200 × 630 dimensions, alt text,
PNG signature, and on-disk dimensions. The deterministic SVG master remains at
`docs/assets/msia-social-preview.svg`. The generated PNG was opened at original
resolution and reviewed for legibility, approved colors and wording, and the
absence of photos, carrier logos, unsupported facts, testimonials, awards, or
statistics.

## Lighthouse results

Scores are percentages from the final one-run desktop collection:

| URL | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| `http://localhost:3417/` | 100 | 100 | 100 | 100 |
| `http://localhost:3417/personal-insurance` | 100 | 100 | 100 | 100 |
| `http://localhost:3417/business-insurance` | 100 | 100 | 100 | 100 |
| `http://localhost:3417/service` | 100 | 100 | 100 | 100 |

Generated Lighthouse reports remain transient under `tests/lighthouse/` and
are excluded from version control.

## Non-mutation evidence

Every browser request in the interaction suite is intercepted. Tests permit
local document, script, style, font, image, and framework traffic, block any
non-local host, and block `POST`, `PUT`, `PATCH`, or `DELETE` regardless of host.
The quote, document, claim, payment, policy-change, certificate, message, and
appointment interactions completed with an empty violation list at all four
viewports. No external mutation occurred.

## Intentionally absent production integrations

The rebuild remains a demonstration. It has no authentication or client
account session, live agency-management or carrier connection, live policy or
claim data, payment processor, document repository, messaging service,
scheduling service, analytics, persistence, upload, transmission, or deployment
configuration. Forms and portal workflows return local-only fictional results.

## Approval items before production

- Privacy and Terms remain drafts requiring legal approval.
- Production contact methods, address, office hours, and support escalation
  paths require business approval.
- Product availability, service locations, carrier relationships/appointments,
  staff biographies, and other agency facts require business confirmation.
- Any authentication, client portal, claims, billing, document, messaging,
  appointment, analytics, data-retention, or third-party integration requires a
  separately approved production design, security review, and operational owner.
