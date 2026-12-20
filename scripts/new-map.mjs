// Založí novou mapu ze vzoru.
//
//   pnpm new <id> [--template hriste|vlastni-svet] [--shared]
//
// Bez --shared vznikne local-maps/<id>, kterou git ignoruje. S --shared vznikne
// maps/<id>, připravená ke sdílení přes pull request.
import { cpSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const args = process.argv.slice(2)
const value = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined)
const template = value('--template') ?? 'hriste'
const id = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--template')
const shared = args.includes('--shared')
const root = new URL('..', import.meta.url).pathname
const templates = join(root, 'templates')

function fail(message) {
  console.error(message)
  process.exit(1)
}
if (!id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id))
  fail(
    'Použití: pnpm new <id> [--template hriste|vlastni-svet] [--shared]\n' +
      'id piš malými písmeny bez diakritiky, slova odděl pomlčkou, např. ostrava-komenskeho-sady.',
  )
const source = join(templates, template)
if (!existsSync(join(source, 'index.ts')))
  fail(
    'Neznámý vzor "' +
      template +
      '". Dostupné: ' +
      readdirSync(templates)
        .filter((n) => !n.includes('.'))
        .join(', '),
  )
const target = join(root, shared ? 'maps' : 'local-maps', id)
if (existsSync(target)) fail(target + ' už existuje.')

cpSync(source, target, { recursive: true })
for (const name of readdirSync(target)) {
  if (!name.endsWith('.ts')) continue
  const file = join(target, name)
  writeFileSync(file, readFileSync(file, 'utf8').replace(/id: '(moje-hriste|muj-svet)'/, `id: '${id}'`))
}
const rel = target.slice(root.length)
console.log(`Vytvořeno ${rel}

Další kroky:
  1. pnpm dev – otevře hru, mapa je v Parkour Maps.
  2. Uprav ${rel}/index.ts (název, město, prvky, trasa). Po uložení se hra obnoví.
  3. pnpm test a pnpm check – ověří trasu, hrazdy, boty, plánek, typy a formát.
${shared ? '  4. Commitni a pushni ji přes pull request (CONTRIBUTING.md).' : '  4. Ke sdílení ji přesuň do maps/ a pošli pull request (CONTRIBUTING.md).'}`)
