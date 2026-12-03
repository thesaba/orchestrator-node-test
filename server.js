// This branch fails at startup on purpose: a deploy of it must roll back by itself.
console.error('Deliberate startup failure (broken branch).')
process.exit(1)
const fs = require('fs')
const path = require('path')
const express = require('express')

const port = Number(process.env.PORT || 3000)
const host = process.env.HOST || '127.0.0.1'

let build = { builtAt: null }
try { build = JSON.parse(fs.readFileSync(path.join(__dirname, 'dist', 'build.json'), 'utf8')) } catch {}

// A dev dependency must not be left after the deploy prunes them.
let devDependencyPresent = true
try { require.resolve('is-number') } catch { devDependencyPresent = false }

const info = () => ({
  app: 'orchestrator-node-test',
  version: require('./package.json').version,
  release: path.basename(__dirname),
  builtAt: build.builtAt,
  node: process.version,
  env: process.env.NODE_ENV || null,
  port,
  devDependencyPresent,
  startedAt
})
const startedAt = new Date().toISOString()

const app = express()
app.get('/health', (req, res) => res.json({ ok: true }))
app.get('/info', (req, res) => res.json(info()))
app.get('/', (req, res) => {
  const i = info()
  res.type('html').send(`<!doctype html>
<meta charset="utf-8"><title>Node test app</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:640px;margin:48px auto;padding:0 16px}td{padding:4px 12px 4px 0}code{background:#f2f2f2;padding:1px 4px;border-radius:3px}</style>
<h1>Node test app is running</h1>
<table>${Object.entries(i).map(([k, v]) => `<tr><td>${k}</td><td><code>${v}</code></td></tr>`).join('')}</table>`)
})

app.listen(port, host, () => console.log(`listening on ${host}:${port} (release ${path.basename(__dirname)})`))
