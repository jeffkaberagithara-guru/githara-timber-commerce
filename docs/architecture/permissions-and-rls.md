# Permissions and RLS (planned)

Status: design target; implementation/testing pending.

Roles: customer, trade_customer (after approval), sales_staff, storekeeper, procurement_staff, dispatch_staff, finance_staff, manager, admin.

Rules:

- Anonymous users read only published catalogue/public media.
- Customers read/update only their own profile, addresses, permitted orders/documents.
- Trade users access only approved trade account/permitted data and prices.
- Staff access role/permission controlled; sensitive operations require explicit permission.
- RLS plus server authorisation on all exposed tables; navigation hiding is never a boundary.
- Service role only in server-only code for required operations.
- Users cannot set own role, approval, credit terms or permissions.
- Trade prices, supplier records, purchase costs, stock audit history and operations data must not be publicly queryable.
