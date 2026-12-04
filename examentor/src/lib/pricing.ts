import type { SubjectId } from "../data/subjects";

export const PRICE_STANDARD = 6000;
export const PRICE_DISCOUNTED = 5500;
export const PRICE_ENGLISH = 3500;
export const PRICE_FULL_PACKAGE = 20000;

/** With this many subjects or more (English counts), the discounted rate applies. */
export const DISCOUNT_FROM = 4;
export const MAX_CUSTOM_SUBJECTS = 6;
export const PLAN_MONTHS = 3;

export const formatNaira = (amount: number): string =>
  `₦${amount.toLocaleString("en-US")}`;

/** Monthly price of one subject when the student takes `count` subjects in total. */
export function rateFor(id: SubjectId, count: number): number {
  if (id === "english") return PRICE_ENGLISH;
  return count >= DISCOUNT_FROM ? PRICE_DISCOUNTED : PRICE_STANDARD;
}

export function priceLines(
  selected: SubjectId[],
): { id: SubjectId; price: number }[] {
  return selected.map((id) => ({ id, price: rateFor(id, selected.length) }));
}

export function monthlyFee(selected: SubjectId[]): number {
  return priceLines(selected).reduce((sum, line) => sum + line.price, 0);
}
