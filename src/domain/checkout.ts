export type DeliveryMethod = "collection" | "delivery-quote";

export const deliveryMethodLabels: Record<DeliveryMethod, string> = {
  collection: "Collection from the yard",
  "delivery-quote": "Delivery quote requested",
};

export type CheckoutInput = {
  fullName: string;
  phone: string;
  email: string;
  deliveryMethod: string;
  deliveryAddress: string;
  notes: string;
};

export type CheckoutField = keyof CheckoutInput;

export type CheckoutErrors = Partial<Record<CheckoutField, string>>;

export type CheckoutValues = {
  fullName: string;
  phone: string;
  email: string;
  deliveryMethod: DeliveryMethod;
  deliveryAddress: string;
  notes: string;
};

export type CheckoutState =
  { status: "idle" } | { status: "error"; errors: CheckoutErrors; message?: string };

export type DemoOrderLine = {
  name: string;
  quantity: number;
  lineTotalMinor: number;
};

export type DemoOrder = {
  reference: string;
  createdAt: string;
  customerName: string;
  phone: string;
  deliveryMethod: DeliveryMethod;
  deliveryAddress?: string;
  notes?: string;
  itemCount: number;
  subtotalMinor: number;
  requiresQuote: boolean;
  lines: DemoOrderLine[];
};

const KENYAN_MOBILE_PATTERN = /^(?:\+?254|0)(?:7|1)\d{8}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCheckout(
  input: CheckoutInput,
): { ok: true; value: CheckoutValues } | { ok: false; errors: CheckoutErrors } {
  const errors: CheckoutErrors = {};

  const fullName = input.fullName.trim().replace(/\s+/g, " ");
  if (fullName.length < 2) {
    errors.fullName = "Enter the full name for this order.";
  } else if (fullName.length > 80) {
    errors.fullName = "Name must be 80 characters or fewer.";
  }

  const phone = input.phone.replace(/[\s()-]/g, "");
  if (!KENYAN_MOBILE_PATTERN.test(phone)) {
    errors.phone = "Enter a Kenyan mobile number, e.g. 0712 345 678 or +254712345678.";
  }

  const email = input.email.trim();
  if (email.length > 0 && !EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address or leave it blank.";
  }

  const deliveryMethod =
    input.deliveryMethod === "collection" || input.deliveryMethod === "delivery-quote"
      ? input.deliveryMethod
      : null;
  if (!deliveryMethod) {
    errors.deliveryMethod = "Choose collection or request a delivery quote.";
  }

  const deliveryAddress = input.deliveryAddress.trim();
  if (deliveryMethod === "delivery-quote" && deliveryAddress.length < 10) {
    errors.deliveryAddress =
      "Enter the delivery address or site location (at least 10 characters).";
  }
  if (deliveryAddress.length > 240) {
    errors.deliveryAddress = "Delivery address must be 240 characters or fewer.";
  }

  const notes = input.notes.trim();
  if (notes.length > 500) {
    errors.notes = "Notes must be 500 characters or fewer.";
  }

  if (Object.keys(errors).length > 0 || deliveryMethod === null) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      fullName,
      phone,
      email,
      deliveryMethod,
      deliveryAddress: deliveryMethod === "delivery-quote" ? deliveryAddress : "",
      notes,
    },
  };
}
