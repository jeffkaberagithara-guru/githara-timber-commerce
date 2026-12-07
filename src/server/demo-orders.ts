import { cookies } from "next/headers";
import type { DemoOrder } from "@/domain/checkout";
import { DEMO_ORDER_COOKIE } from "@/lib/constants";

export async function readDemoOrder(): Promise<DemoOrder | null> {
  const store = await cookies();
  const raw = store.get(DEMO_ORDER_COOKIE)?.value;
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as DemoOrder;
    if (
      !parsed ||
      typeof parsed.reference !== "string" ||
      typeof parsed.customerName !== "string" ||
      !Number.isSafeInteger(parsed.itemCount) ||
      parsed.itemCount < 0 ||
      !Number.isSafeInteger(parsed.subtotalMinor) ||
      parsed.subtotalMinor < 0 ||
      !Array.isArray(parsed.lines)
    ) {
      return null;
    }
    const linesAreValid = parsed.lines.every(
      (line) =>
        typeof line === "object" &&
        line !== null &&
        typeof line.name === "string" &&
        Number.isSafeInteger(line.quantity) &&
        line.quantity > 0 &&
        Number.isSafeInteger(line.lineTotalMinor) &&
        line.lineTotalMinor >= 0,
    );
    if (!linesAreValid) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function writeDemoOrder(order: DemoOrder): Promise<void> {
  const store = await cookies();
  store.set(DEMO_ORDER_COOKIE, JSON.stringify(order), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60,
    secure: process.env.NODE_ENV === "production",
  });
}
