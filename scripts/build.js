// Build step. It uses a dev dependency (is-number), so a deploy has to install
// dev dependencies before building; the app itself never needs it at runtime.
const fs = require('fs')
const path = require('path')
const isNumber = require('is-number')

const builtAt = new Date().toISOString()
if (!isNumber(Date.now())) throw new Error('unexpected clock')

fs.mkdirSync(path.join(__dirname, '..', 'dist'), { recursive: true })
fs.writeFileSync(
  path.join(__dirname, '..', 'dist', 'build.json'),
  JSON.stringify({ builtAt }, null, 2) + '\n'
)
console.log(`built at ${builtAt}`)
