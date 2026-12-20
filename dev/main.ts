// Spustí celou hru (z předpřipraveného SDK) s mapami z tohoto repozitáře.
// Mapy najdeš v menu Parkour Maps. Vzory z templates/ se přidají s ?vzory v adrese.
import '../sdk/style.css'
import { startGame, type MapDefinition } from '#sdk'

type Module = { default: MapDefinition }
const shared = import.meta.glob<Module>('../maps/*/index.ts', { eager: true })
const local = import.meta.glob<Module>('../local-maps/*/index.ts', { eager: true })
const templates = import.meta.glob<Module>('../templates/*/index.ts', { eager: true })
const withTemplates = new URLSearchParams(location.search).has('vzory')

startGame(
  Object.entries({ ...shared, ...local, ...(withTemplates ? templates : {}) }).map(([path, m]) => [
    path,
    m.default,
  ]),
)
