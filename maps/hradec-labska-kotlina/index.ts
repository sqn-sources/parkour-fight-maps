import { defineMap, isoPreview, surfaceSvg } from '#sdk'
import {
  courtBounds,
  destinations,
  floor,
  hradecPieces,
  land,
  location,
  scale,
  waterHeight,
  X,
  Z,
} from './plan.ts'
import { riverMap } from './map.ts'
import { RiverWalk } from './walk.ts'
import { kotlina } from './world.ts'

// Labská kotlina v Hradci Králové: parkourové hřiště u Labe, most Hučák,
// Jiráskovy sady a soutok s Orlicí. Plán vychází z mapy se severem nahoře;
// u, v jsou souřadnice v plánku (viz plan.ts), X(u), Z(v) převádí na metry.
export default defineMap({
  id: 'kotlina',
  name: 'Labská kotlina',
  city: 'Hradec Králové',
  description: {
    en: 'Parkour by the Elbe, the Hučák bridge and Jirásek Gardens',
    cs: 'Parkour u Labe, most Hučák a Jiráskovy sady',
  },
  author: 'Parkour & Fight',
  order: 1,
  water: true,
  spots: destinations.map((d) => d.name),
  // Start a respawn u parkourového hřiště.
  startSpot: 1,
  build: kotlina,
  walker: (solids) => new RiverWalk(solids),
  bots: {
    zones: [
      [X(262), Z(715), 7],
      [X(300), Z(673), 8],
      [X(200), Z(681), 9],
      [X(272), Z(590), 8],
      [X(371), Z(736), 7],
      [X(451), Z(426), 6],
      [X(774), Z(568), 9],
      [X(665), Z(990), 8],
    ],
    ground: floor,
    walkable: (x, z) => land(x, z) >= 0,
  },
  preview() {
    const { left, right, north, south } = courtBounds
    const x = X((left + right) / 2),
      z = Z((north + south) / 2)
    const halfWidth = ((right - left) * scale) / 2,
      halfDepth = ((south - north) * scale) / 2
    return isoPreview({
      pieces: hradecPieces.map((p) => ({ ...p, x: p.x - x, z: p.z - z })),
      zoom: 6.25,
      grass: '#5e8a61',
      surface: surfaceSvg('rect', halfWidth, halfDepth, '#d78364'),
      decoration:
        '<path d="M13 -27Q16 -3 12 23H30V-27Z" fill="#4297b1"/><path d="M14 -27Q17 -3 13 23" fill="none" stroke="#8ac4c8" stroke-width=".27"/>',
      trees: [
        [-11, -10],
        [-11, -8],
        [-11, 1],
        [9, -14],
        [4, -14],
      ],
    })
  },
  minimap: ({ x, z, yaw, enemies }) => riverMap(x, z, yaw, enemies),
  status(x, z, cameraY) {
    const depth = Math.max(0, waterHeight(x, z) - cameraY)
    return location(x, z) + (depth > 0 ? '   /   ' + depth.toFixed(1) + ' m' : '')
  },
})
