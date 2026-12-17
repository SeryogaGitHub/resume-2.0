import { readdir, readFile, access } from 'node:fs/promises'
import path from 'node:path'

const dist = path.resolve('dist')
const base = '/resume-2.0/'

const errors = new Set()

async function check(dir) {
  for (const item of await readdir(dir, {
    withFileTypes: true
  })) {
    const file = path.join(dir, item.name)

    if (item.isDirectory()) {
      await check(file)
      continue
    }

    if (!/\.(html|js|css)$/i.test(item.name)) {
      continue
    }

    const content = await readFile(file, 'utf8')

    const urls = content.match(
        /\/resume-2\.0\/(?:assets|src\/assets)\/[^\s"'\x60()<>,;]+/g
    ) || [];

    for (const url of urls) {
      const relativePath = url
          .slice(base.length)
          .split(/[?#]/)[0]

      const target = path.join(
          dist,
          relativePath
      )

      try {
        await access(target)
      } catch {
        errors.add(url)
      }
    }
  }
}

await check(dist)

if (errors.size) {
  console.error('[ASSETS] Missing files:')

  for (const error of errors) {
    console.error(error)
  }

  process.exitCode = 1
} else {
  console.log('[ASSETS] OK')
}