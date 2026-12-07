# Public Repository Strategy - Githara Timber Co.

## Purpose

This repository serves two purposes: support the real Githara Timber Co. business and demonstrate Jeff Kabera Githara's product/engineering work. It must read as a thoughtful engineering case study, never as a code dump or a source of private business data.

## Positioning

Repository: `githara-timber-commerce`
Suggested description once implementation is meaningful:

> A full-stack timber and wood-materials commerce platform for retail, trade purchasing and physical yard operations — designed for the Kenyan market.

Do not add topics for technologies or features not actually implemented.

## Quality bar

- Accurate README distinguishing implemented, planned and configured-only features.
- Real screenshots after implementation, clearly labelled demo data.
- Architecture diagram, data model, business rules and ADRs.
- Reproducible setup and real automated checks.
- Tests for pricing, inventory, permissions and order/payment state.
- Accessible and responsive UI evidence.
- Meaningful commit/PR history without artificial inflation.

## Never commit

- `.env`, `.env.local`, `.env.production` or real environment files.
- Supabase service-role keys, DB passwords/connection strings.
- Daraja consumer secrets/passkeys, webhook secrets.
- Payment/email/SMS/maps provider credentials.
- Customer names, phones, emails, addresses, order histories or documents.
- Supplier agreements, confidential price lists, bank details or private contacts.
- Employee personal data, passwords, tokens or production logs.
- Real business exports, backups, invoices or database dumps.

## Safe to commit

- Source code and reviewed migrations.
- `.env.example` with placeholders only.
- Clearly fictional seed data labelled illustrative.
- Brand/design documentation intended for publication.
- Sanitised screenshots from demo data.
- Architecture diagrams, tests and setup instructions.

## Data policy

Use a dedicated demo dataset with fictional names and records. Example prices/quantities must be labelled illustrative. Demo logins must exist only in demo environments with no production connection. Never publish a real administrator account.

## README status rule

Update README as implementation changes. Never invent live URLs, test counts, Lighthouse scores, certifications, customer counts or completion status.

## Release readiness

Before public release/repository publication by the owner: name/description/topics accurate; no secrets or private data tracked; demo data fictional; licences reviewed; screenshots genuine/sanitised; CI passes cleanly; setup works fresh; RLS/authorisation tested; licence decision explicit; security reporting present.
