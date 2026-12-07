# Inventory Invariants

Status: required design rules; enforcement is implemented in later phases.

1. No overselling under concurrent checkout/POS activity.
2. Available quantity derived consistently from on-hand, reserved and unavailable/quarantined quantities.
3. Every stock-affecting event has an immutable movement record with reason/actor/reference.
4. Balance changes and movement records occur atomically in a transaction/DB function.
5. Reservations expire/release safely and idempotently.
6. Returns do not become sellable until inspected and approved.
7. Damaged/quarantined stock is excluded from available stock.
8. POS and web orders use the same reservation/issue mechanisms.
9. Manual adjustment requires permission, reason and audit.
10. Row locking/atomic DB functions or equivalent robust concurrency; never read-then-write browser logic.
