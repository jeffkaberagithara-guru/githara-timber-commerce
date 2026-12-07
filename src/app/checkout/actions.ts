"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { resolveCart } from "@/domain/cart";
import { getProductBySlug } from "@/domain/catalog";
import {
  validateCheckout,
  type CheckoutInput,
  type CheckoutState,
  type DemoOrder,
} from "@/domain/checkout";
import { clearCartCookie, readCartLines } from "@/server/cart";
import { writeDemoOrder } from "@/server/demo-orders";

function readField(formData: FormData, key: keyof CheckoutInput): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function checkoutAction(
  _previousState: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const { cart } = resolveCart(await readCartLines(), getProductBySlug);
  if (cart.lines.length === 0) {
    return {
      status: "error",
      errors: {},
      message: "Your cart is empty. Add a product before checking out.",
    };
  }

  const validation = validateCheckout({
    fullName: readField(formData, "fullName"),
    phone: readField(formData, "phone"),
    email: readField(formData, "email"),
    deliveryMethod: readField(formData, "deliveryMethod"),
    deliveryAddress: readField(formData, "deliveryAddress"),
    notes: readField(formData, "notes"),
  });

  if (!validation.ok) {
    return {
      status: "error",
      errors: validation.errors,
      message: "Check the highlighted fields and try again.",
    };
  }

  const reference = `GT-DEMO-${Date.now().toString(36).toUpperCase()}`;
  const order: DemoOrder = {
    reference,
    createdAt: new Date().toISOString(),
    customerName: validation.value.fullName,
    phone: validation.value.phone,
    deliveryMethod: validation.value.deliveryMethod,
    deliveryAddress: validation.value.deliveryAddress || undefined,
    notes: validation.value.notes || undefined,
    itemCount: cart.itemCount,
    subtotalMinor: cart.subtotal.minor,
    requiresQuote: cart.requiresQuote,
    lines: cart.lines.map((line) => ({
      name: line.product.name,
      quantity: line.quantity,
      lineTotalMinor: line.lineTotal.minor,
    })),
  };

  await writeDemoOrder(order);
  await clearCartCookie();
  revalidatePath("/cart");
  redirect("/checkout/confirmation");
}
