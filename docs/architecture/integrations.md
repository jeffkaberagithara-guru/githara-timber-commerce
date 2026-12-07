# Integrations (planned)

Status: adapter boundaries and documentation; no real integration is configured.

## Payments

Safaricom Daraja/M-Pesa candidate. Secrets server-only; verify official docs before endpoints. Local fake provider behind explicit development flag; clearly labelled non-production. Card provider only after selection/credentials.

## eTIMS

Adapter boundary only. Do not call documents valid eTIMS invoices unless real integration and verification are configured. Store integration identifiers/submission states safely.

## Email/SMS/WhatsApp

Provider interfaces with notification outbox, retries, idempotency and delivery status. Development sink uses local preview/console with fictional data only; never log secrets.

## Maps/delivery

Address fallback without map key. Geocoding optional and graceful. Internal manual delivery workflow works without third-party fleet API.

## Analytics

No trackers before consent/configuration review. Never send trade/payment/personal data to analytics.
