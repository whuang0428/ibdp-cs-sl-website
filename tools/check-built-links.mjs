import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// Inspect the generated HTML so VitePress's actual heading IDs are checked.
// Run docs:build first. This check is read-only and makes no network requests.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'docs/.vitepress/dist')
const config = readFileSync(join(root, 'docs/.vitepress/config.mts'), 'utf8')
const base = config.match(/\bbase:\s*'([^']+)'/)?.[1] || '/'
const origin = 'https://local-link-check.invalid'
const decode = (text) => text.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[\da-f]+);/gi, (entity) => {
  const named = { '&amp;': '&', '&quot;': '"', '&apos;': "'", '&lt;': '<', '&gt;': '>' }
  if (named[entity]) return named[entity]
  return String.fromCodePoint(entity[2].toLowerCase() === 'x'
    ? parseInt(entity.slice(3, -1), 16) : parseInt(entity.slice(2, -1), 10))
})
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)])
}
if (!existsSync(join(dist, 'index.html'))) {
  console.error('No built site. Run npm run docs:build first.')
  process.exit(1)
}
const pages = new Map(walk(dist).filter((file) => file.endsWith('.html')).map((file) => {
  const html = readFileSync(file, 'utf8')
  const ids = new Set([...html.matchAll(/\bid="([^"]*)"/g)].map((match) => decode(match[1])))
  const links = [...html.matchAll(/<a\b[^>]*?\bhref=(['"])(.*?)\1/gs)].map((match) => decode(match[2]))
  return [file, { ids, links }]
}))
const failures = new Set()
let checked = 0
let fragments = 0
for (const [file, { links }] of pages) {
  const route = relative(dist, file).split('\\').join('/').replace(/index\.html$/, '').replace(/\.html$/, '')
  const source = new URL(base + route, origin)
  for (const href of links) {
    const target = new URL(href, source)
    if (target.origin !== origin) continue
    checked++
    const report = (reason) => failures.add(`${relative(dist, file)} -> ${href}: ${reason}`)
    if (!target.pathname.startsWith(base)) {
      report('outside the configured site base')
      continue
    }
    const path = join(dist, decodeURIComponent(target.pathname.slice(base.length)))
    const destination = [path, `${path}.html`, join(path, 'index.html')]
      .find((candidate) => pages.has(candidate))
    if (!destination) {
      if (!existsSync(path) || !statSync(path).isFile()) report('missing target')
      continue
    }
    if (target.hash && target.hash !== '#') {
      fragments++
      const id = decodeURIComponent(target.hash.slice(1))
      if (!pages.get(destination).ids.has(id)) report(`missing fragment ${id}`)
    }
  }
}
console.log(`Checked ${pages.size} HTML pages, ${checked} internal links and ${fragments} fragment links.`)
if (failures.size) {
  for (const failure of failures) console.error(failure)
  console.error(`${failures.size} broken links.`)
  process.exitCode = 1
} else {
  console.log('No broken internal routes or fragments.')
}
