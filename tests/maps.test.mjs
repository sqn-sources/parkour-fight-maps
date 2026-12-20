// Společné testy pro každou mapu v maps/, local-maps/ a templates/.
// Nová mapa je dostane automaticky, bez psaní vlastního testu.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { registerMapTests, registerMenuTest } from '#sdk/testing'

const root = new URL('../', import.meta.url)
const folders = (dir) =>
  existsSync(new URL(dir, root))
    ? readdirSync(new URL(dir, root), { withFileTypes: true })
        .filter((d) => d.isDirectory() && existsSync(new URL(dir + d.name + '/index.ts', root)))
        .map((d) => dir + d.name)
    : []
const load = async (dir) => [dir, (await import(new URL(dir + '/index.ts', root).href)).default]
const playable = await Promise.all([...folders('maps/'), ...folders('local-maps/')].map(load))
const templates = await Promise.all(folders('templates/').map(load))

registerMenuTest(test, assert, playable)
registerMapTests(test, assert, [...playable, ...templates])
