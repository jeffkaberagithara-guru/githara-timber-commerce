# Security Policy

## Reporting

This repository is a public portfolio/commercial project in development. If you discover a security issue, do not open a public issue with exploit details. Contact the repository owner through the GitHub profile listed in the README.

## Security boundaries

- No secrets, credentials, private keys, tokens, or production environment files are committed.
- `.env.example` contains placeholders only.
- Customer, supplier, employee, and business-sensitive data must never be committed.
- Demo data in this repository is fictional and labelled.
- Privileged operations must be enforced server-side and in database policies when Supabase is configured.

## Supported status

The project is under active development. Security hardening, dependency scanning, and audit logging are part of the implementation roadmap and should be verified before any production use.
