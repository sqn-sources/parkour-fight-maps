// Plán mapy bez 3D grafiky. Používá ho hra i testy v Node.js.
import { piece, rail, type CourtPlan, type Equipment } from '#sdk'

// Betonové bloky a schody na náměstí. Souřadnice v metrech, x na východ, z na jih.
const route: Equipment[] = [
  piece('vault', 0, 10, 3, 1.2, 1),
  piece('panel', 0, 4, 3, 3, 2.6),
  piece('panel', 6, 4, 3, 3, 4.4),
  piece('panel', 6, -2, 3, 3, 6),
  piece('panel', 0, -2, 4, 4, 7.5),
]
route.forEach((p, i) => (p.number = i + 1))

const pieces: Equipment[] = [
  ...route,
  // Lavičky a zídky kolem kašny.
  piece('beam', -8, 6, 3.2, 0.45, 0.48),
  piece('beam', -8, -6, 3.2, 0.45, 0.48),
  piece('vault', -12, 0, 0.5, 4, 1.1),
  // Hrazdy na rohu náměstí.
  rail(10, 10, 2.6, 0, 2.3),
  rail(10, 12, 2.6, 0, 1.1),
]

export const plan: CourtPlan = {
  pieces,
  route,
  pads: [{ x: -4, z: 12, y: 0, yaw: 0 }],
  halfWidth: 16,
  halfDepth: 14,
  spawn: route[0].z + 6,
  bounds: { x: 20, z: 18 },
}

/** Kašna uprostřed západní části náměstí. */
export const fountain = { x: -8, z: 0, radius: 2.2, height: 0.7 }
