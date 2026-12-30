/** Contact details as published on bellelovestarts.com. */
export const STORE = {
  email: "info@bellelovestarts.com",
  phone: "+94 71 568 6060",
  phoneHref: "tel:+94715686060",
  location: "Colombo, Sri Lanka",
  facebook: "https://facebook.com/belle.beautylk/",
  instagram: "https://instagram.com/belle.beautylk",
};

export const SHIPPING_FLAT_LKR = 450;
export const FREE_SHIPPING_OVER_LKR = 6000;

/** The "extra 20% off sale items" offer advertised on the home page. */
export const SALE_EXTRA_OFF = 0.2;

export function saleDiscountFor(lines: { priceLkr: number; basePriceLkr?: number; compareAtLkr?: number | null; quantity: number }[]) {
  const onSale = lines.reduce(
    (sum, l) =>
      l.compareAtLkr && l.compareAtLkr > l.priceLkr && l.priceLkr === l.basePriceLkr
        ? sum + l.priceLkr * l.quantity
        : sum,
    0,
  );
  return Math.round(onSale * SALE_EXTRA_OFF);
}

export function shippingFor(subtotalLkr: number) {
  if (subtotalLkr <= 0 || subtotalLkr > FREE_SHIPPING_OVER_LKR) return 0;
  return SHIPPING_FLAT_LKR;
}
