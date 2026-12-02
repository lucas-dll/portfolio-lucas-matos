import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { build } from 'vite'

const { values: { base, outDir = 'dist' } } = parseArgs({
  options: { base: { type: 'string' }, outDir: { type: 'string' } },
})

await build({ base, build: { outDir } })

// Keep the server bundle next to its dependencies and outside the public output.
const serverDir = await mkdtemp(resolve('node_modules/.portfolio-render-'))
try {
  await build({
    base,
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: serverDir,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'render.mjs' } },
    },
  })
  const { render } = await import(pathToFileURL(join(serverDir, 'render.mjs')).href)
  const index = join(outDir, 'index.html')
  const html = await readFile(index, 'utf8')
  const root = '<div id="root"></div>'
  if (!html.includes(root)) throw new Error('Missing portfolio root in the built index.html')

  const year = new Date().getFullYear()
  const markup = render(year)
  const renderedHtml = html.replace(root, () => `<div id="root" data-build-year="${year}">${markup}</div>`)
  await writeFile(index, renderedHtml)
} finally {
  await rm(serverDir, { recursive: true, force: true })
}
