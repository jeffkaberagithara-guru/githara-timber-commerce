"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { MAX_LINE_QUANTITY, parseQuantity } from "@/domain/cart";
import { getProductBySlug } from "@/domain/catalog";
import { readCartLines, writeCartLines } from "@/server/cart";

export async function addToCartAction(formData: FormData): Promise<void> {
  const slug = String(formData.get("slug") ?? "").trim();
  const product = getProductBySlug(slug);
  if (!product) {
    redirect("/shop");
  }

  const requested = parseQuantity(formData.get("quantity") ?? "1") ?? 1;
  const lines = await readCartLines();
  const existing = lines.find((line) => line.slug === slug);

  if (existing) {
    existing.quantity = Math.min(existing.quantity + requested, MAX_LINE_QUANTITY);
  } else {
    lines.push({ slug, quantity: requested });
  }

  await writeCartLines(lines);
  revalidatePath("/cart");
  redirect("/cart");
}

export async function updateCartQuantityAction(formData: FormData): Promise<void> {
  const slug = String(formData.get("slug") ?? "").trim();
  if (!getProductBySlug(slug)) {
    redirect("/cart");
  }

  const rawQuantity = String(formData.get("quantity") ?? "").trim();
  const numericQuantity = Number(rawQuantity);
  const lines = await readCartLines();
  const exists = lines.some((line) => line.slug === slug);

  if (!exists) {
    redirect("/cart");
  }

  let nextLines = lines;
  if (!Number.isFinite(numericQuantity)) {
    nextLines = lines;
  } else if (numericQuantity <= 0) {
    nextLines = lines.filter((line) => line.slug !== slug);
  } else {
    const quantity = Math.min(Math.floor(numericQuantity), MAX_LINE_QUANTITY);
    nextLines = lines.map((line) => (line.slug === slug ? { ...line, quantity } : line));
  }

  await writeCartLines(nextLines);
  revalidatePath("/cart");
  redirect("/cart");
}

export async function removeCartLineAction(formData: FormData): Promise<void> {
  const slug = String(formData.get("slug") ?? "").trim();
  const lines = await readCartLines();
  await writeCartLines(lines.filter((line) => line.slug !== slug));
  revalidatePath("/cart");
  redirect("/cart");
}

export async function clearCartAction(): Promise<void> {
  await writeCartLines([]);
  revalidatePath("/cart");
  redirect("/cart");
}
