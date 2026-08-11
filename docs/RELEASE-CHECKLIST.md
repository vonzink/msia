# MSIA Production Release Checklist

Status: **DO NOT DEPLOY**

This verified handoff is a local-only demo, not a production release candidate.
Deployment is prohibited until every blocking checkbox below has documented
evidence, a named accountable approver, and written approval. A passing local
test suite does not satisfy business, legal, privacy, security, integration, or
production-readiness gates.

## 1. Release identity and authority

- [ ] MSIA has named the business release owner, technical owner, legal/compliance
      approver, privacy owner, security owner, operations/support owner, and final
      go/no-go approver.
- [ ] Release scope, change window, rollback owner, incident contacts, and
      acceptance criteria are approved.
- [ ] Deployment, DNS, WordPress migration/retirement, hosting, and credentials
      have been separately authorized; this handoff itself grants none of those
      permissions.

## 2. Business facts and content

- [ ] Every blocking item in `docs/CONTENT-APPROVALS.md` is resolved with source,
      approver, approval date, effective date, and review/expiration date.
- [ ] Current staff, titles, biographies, photos, licenses, address, phones,
      emails, office hours, after-hours process, and response promises are
      approved.
- [ ] Licensed states, products, carrier appointments, carrier links/logos,
      awards, testimonials, ownership history, and MSFG relationship wording are
      verified and approved.
- [ ] Final brand, team, social-share, award, and carrier assets have documented
      ownership/license and accessibility text; interim assets are removed.
- [ ] Visible content, metadata, structured data, sitemap, support scripts, and
      operational records agree on the approved facts.

## 3. Legal, privacy, forms, and accessibility

- [ ] Counsel/compliance approves final Privacy, Terms, insurance limitations,
      licensing, trademarks, testimonials, third-party links, electronic
      communication, and accessibility language.
- [ ] Quote, contact, referral, claim, payment, policy-change, certificate,
      document, messaging, and scheduling workflows have approved purposes,
      fields, notices, consent, authoritative completion language, and owners.
- [ ] Data inventory and flow diagrams identify collection, processors,
      jurisdictions, access, encryption, logging/redaction, retention/deletion,
      rights handling, legal holds, backups, and incident response.
- [ ] File upload, if enabled, has approved type/size rules, malware scanning,
      quarantine, storage, authorization, encryption, retention, deletion, and
      abuse controls.
- [ ] Cookies, analytics, consent management, and vendor disclosures are approved
      before any tracking is introduced.
- [ ] Accessibility review includes keyboard, screen-reader, zoom/reflow,
      contrast, reduced motion, error recovery, and a monitored accommodation
      channel with escalation ownership.

## 4. Credentials and integrations

- [ ] Every contract in `docs/INTEGRATION-HANDOFF.md` has an approved production
      adapter or remains clearly disabled; no mock result is represented as live.
- [ ] Vendors, data-processing terms, APIs/versions, systems of record, data
      mappings, authorization rules, rate limits, failure modes, reconciliation,
      support, and service ownership are approved.
- [ ] Identity proofing, MFA/session/recovery design, client-policy authorization,
      tenant isolation, least privilege, and audit requirements are implemented
      and independently tested.
- [ ] Production secrets exist only in an approved secret manager with separate
      environments, scoped access, rotation, audit, and break-glass procedures.
      No credential or real environment value is committed or copied into the
      handoff.
- [ ] Carrier destinations and payment/claim paths are independently verified and
      protected against phishing/open redirects; any payment design has an
      approved PCI scope.

## 5. Security and operations

- [ ] Threat model, privacy/security architecture review, dependency and secret
      scans, code review, penetration testing, authorization tests, abuse/rate
      controls, and remediation evidence are approved.
- [ ] Production headers, TLS, cookie/session settings, CSP, CORS/CSRF controls,
      domain allowlists, logging redaction, monitoring, alerting, audit logs,
      backups, recovery, incident response, and kill switches are verified.
- [ ] Hosting, environment separation, access control, branch/release protection,
      build provenance, artifact integrity, dependency update process, and
      rollback are documented and exercised.
- [ ] Support has runbooks for authentication, account linkage, claims, payments,
      documents, messages, scheduling, service requests, privacy requests,
      accessibility requests, vendor outages, and security incidents.

## 6. Production testing and launch evidence

- [ ] The clean verification sequence in the README passes on the exact release
      commit with zero skipped tests and archived results.
- [ ] Production-like integration, authorization/tenant-isolation, migration,
      load, resilience, recovery, observability, and rollback tests pass using
      synthetic data.
- [ ] Browser, device, accessibility, SEO, redirect, canonical, structured-data,
      form, email/notification, analytics/consent, and failure-state acceptance
      tests pass against the release environment.
- [ ] No real action can be ambiguously reported: lead receipt, document request,
      claim filing, payment, policy change, certificate generation, message
      delivery, and appointment reservation each use authoritative confirmation.
- [ ] Security, privacy, business, legal, operations, and technical owners review
      final evidence and record go/no-go approval.

## 7. Domain and launch controls

- [ ] `https://msins.us` remains the canonical production origin in metadata,
      sitemap, structured data, redirects, monitoring, and launch validation.
- [ ] `zvzsolutions.com/msia` is preview-only, non-canonical, and non-indexed; it
      never replaces `https://msins.us` in production metadata or configuration.
- [ ] DNS and redirects are captured before change, changes are authorized, TTLs
      and rollback are planned, TLS is valid, and the former WordPress content is
      backed up and recoverable before any cutover.
- [ ] Post-launch smoke tests verify canonical URLs, redirects, forms,
      integrations, authentication, authorization, monitoring, and rollback
      triggers from outside the hosting environment.

## Release decision

- [ ] All prior sections are complete with linked evidence and no expired
      approval.
- [ ] Final go/no-go approver authorizes deployment of the exact tested commit and
      artifact.

Until both boxes are checked, the release decision is **NO-GO**. Do not deploy,
change DNS, modify WordPress, configure production credentials, or present this
demo as a live insurance system.
