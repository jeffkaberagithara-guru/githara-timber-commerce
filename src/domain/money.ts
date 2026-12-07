export type CurrencyCode = "KES";

export type Money = {
  readonly minor: number;
  readonly currency: CurrencyCode;
};

export function moneyFromMinor(minor: number, currency: CurrencyCode = "KES"): Money {
  if (!Number.isSafeInteger(minor)) {
    throw new RangeError("Money must be a safe integer number of minor units.");
  }
  return { minor, currency };
}

export function moneyFromMajor(major: number, currency: CurrencyCode = "KES"): Money {
  if (!Number.isFinite(major)) {
    throw new RangeError("Money major units must be a finite number.");
  }
  return moneyFromMinor(Math.round(major * 100), currency);
}

export function zeroMoney(currency: CurrencyCode = "KES"): Money {
  return moneyFromMinor(0, currency);
}

function assertSameCurrency(left: Money, right: Money): void {
  if (left.currency !== right.currency) {
    throw new RangeError(`Cannot combine ${left.currency} and ${right.currency}.`);
  }
}

export function addMoney(left: Money, right: Money): Money {
  assertSameCurrency(left, right);
  return moneyFromMinor(left.minor + right.minor, left.currency);
}

export function multiplyMoney(money: Money, quantity: number): Money {
  if (!Number.isSafeInteger(quantity) || quantity < 0) {
    throw new RangeError("Quantity must be a non-negative safe integer.");
  }
  if (!Number.isSafeInteger(money.minor * quantity)) {
    throw new RangeError("Money multiplication exceeded safe integer range.");
  }
  return moneyFromMinor(money.minor * quantity, money.currency);
}

export function sumMoney(values: readonly Money[], currency: CurrencyCode = "KES"): Money {
  return values.reduce((total, value) => addMoney(total, value), zeroMoney(currency));
}

export function formatMoney(money: Money): string {
  const hasCents = money.minor % 100 !== 0;
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: money.currency,
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(money.minor / 100);
}
