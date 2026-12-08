// Delivery charge. Prottek product er nijer charge ache: $1 theke $10 er moddhe (admin theke set hoy).
export const SHIP_MIN = 1;
export const SHIP_MAX = 10;

// Charge ti safe range e ante hobe
export const clampShip = (v) => Math.min(SHIP_MAX, Math.max(SHIP_MIN, parseInt(v) || SHIP_MAX));

// items: [{ free, shipping }]. Sob free hole 0. Na hole cart er sobcheye beshi charge ta delivery fee.
export function deliveryFee(items) {
  const paid = items.filter((i) => !i.free);
  if (!paid.length) return 0;
  return Math.max(...paid.map((i) => clampShip(i.shipping)));
}
