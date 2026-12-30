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

export function shippingFor(subtotalLkr: number) {
  if (subtotalLkr <= 0 || subtotalLkr > FREE_SHIPPING_OVER_LKR) return 0;
  return SHIPPING_FLAT_LKR;
}
