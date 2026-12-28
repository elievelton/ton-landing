/** Retorna o desconto fixo atual do cupom. */
export function getCouponDiscount(_now: Date = new Date()): number {
  return 0.2
}

export function getCouponPercentLabel(now: Date = new Date()): string {
  return String(Math.round(getCouponDiscount(now) * 100))
}
