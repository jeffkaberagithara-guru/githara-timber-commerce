import { cookies } from "next/headers";
import {
  parseCartCookie,
  resolveCart,
  serializeCartCookie,
  type Cart,
  type CartLineInput,
} from "@/domain/cart";
import { getProductBySlug } from "@/domain/catalog";
import { CART_COOKIE, CART_COOKIE_MAX_AGE_SECONDS } from "@/lib/constants";

export async function readCartLines(): Promise<CartLineInput[]> {
  const store = await cookies();
  return parseCartCookie(store.get(CART_COOKIE)?.value);
}

export async function readCart(): Promise<Cart> {
  return resolveCart(await readCartLines(), getProductBySlug).cart;
}

export async function writeCartLines(lines: readonly CartLineInput[]): Promise<void> {
  const store = await cookies();
  store.set(CART_COOKIE, serializeCartCookie(lines), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: CART_COOKIE_MAX_AGE_SECONDS,
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearCartCookie(): Promise<void> {
  const store = await cookies();
  store.set(CART_COOKIE, "[]", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    secure: process.env.NODE_ENV === "production",
  });
}
