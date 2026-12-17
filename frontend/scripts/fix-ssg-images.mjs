import { readdir, readFile, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'

const dist = path.resolve('dist')
const mapPath = path.join(dist, '.image-replacements.json')

let replacements = {}

try {
  replacements = JSON.parse(
      await readFile(mapPath, 'utf8')
  )
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}

const pairs = Object.entries(replacements)

let changed = 0

async function visit(dir) {
  const items = await readdir(dir, {
    withFileTypes: true
  })

  for (const item of items) {
    const file = path.join(dir, item.name)

    if (item.isDirectory()) {
      await visit(file)
      continue
    }

    if (!item.name.endsWith('.html')) continue

    const original = await readFile(file, 'utf8')

    let html = original

    for (const [oldName, newName] of pairs) {
      html = html.replaceAll(oldName, newName)
    }

    if (html !== original) {
      await writeFile(file, html)
      changed++
    }
  }
}

await visit(dist)

await rm(mapPath, { force: true })

console.log(
    `[SSG] Updated HTML files: ${changed}`
)