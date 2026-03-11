export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function isMyanmarText(text: string) {
  return /[\u1000-\u109F\uA9E0-\uA9FF\uAA60-\uAA7F]/.test(text);
}

export function formatPrice(amount: number, currency: "MMK") {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount).concat(` ${currency}`);
}

export function clampQuantity(quantity: number, stock: number) {
  if (stock <= 0) return 0;
  return Math.min(Math.max(quantity, 1), stock);
}

