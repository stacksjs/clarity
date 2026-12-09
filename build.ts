import { dts } from 'bun-plugin-dtsx'
import { rm } from 'node:fs/promises'
import pkg from './package.json'

const external = Object.keys(pkg.dependencies ?? {})

await rm('./dist', { recursive: true, force: true })

await Bun.build({
  entrypoints: ['src/index.ts'],
  outdir: './dist',
  format: 'esm',
  external,
  plugins: [dts()],
  splitting: true,
  target: 'node',
  minify: true,
})

await Bun.build({
  entrypoints: ['bin/cli.ts'],
  outdir: './dist/bin',
  format: 'esm',
  external,
  target: 'node',
  minify: true,
})

await Bun.build({
  entrypoints: ['src/browser.ts'],
  outdir: './dist',
  target: 'browser',
  plugins: [dts()],
  minify: true,
})
