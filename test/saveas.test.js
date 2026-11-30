/*
 * Jinnang saveAs() smoke tests — Node-based, no browser required.
 * Verifies the revival fixes on top of upstream 2.0.4.
 */
'use strict'

const assert = require('assert')
const path = require('path')

let passed = 0
function test (name, fn) {
  try {
    fn()
    passed++
    console.log('PASS', name)
  } catch (e) {
    console.error('FAIL', name, '-', e.message)
    process.exitCode = 1
  }
}

// --- 1. CommonJS require works and returns a function (main entry) --------
const saveAsCJS = require(path.join(__dirname, '..', 'dist', 'FileSaver.min.js'))
test('CJS require returns saveAs function', () => {
  assert.strictEqual(typeof saveAsCJS, 'function')
})

const saveAsUMD = require(path.join(__dirname, '..', 'dist', 'FileSaver.js'))
test('UMD dist require returns saveAs function', () => {
  assert.strictEqual(typeof saveAsUMD, 'function')
})

// --- 2. Worker branch fails loudly instead of silently (#779 / #832) ------
test('worker-context saveAs logs a visible error', () => {
  const umd = require('fs').readFileSync(path.join(__dirname, '..', 'dist', 'FileSaver.js'), 'utf8')
  // the worker noop branch must carry a console.error call
  assert.ok(/window !== _global \? function saveAs\(\) \{\s*\/\/ #779[\s\S]{0,200}console\.error/.test(umd),
    'worker branch lacks console.error')
})

test('minified build keeps the worker warning', () => {
  const src = require('fs').readFileSync(path.join(__dirname, '..', 'dist', 'FileSaver.min.js'), 'utf8')
  assert.ok(src.includes('web worker'), 'min build lost the worker warning text')
})

// --- 3. SamsungBrowser clicks synchronously (#661) -------------------------
test('SamsungBrowser branch present in UMD and min builds', () => {
  const umd = require('fs').readFileSync(path.join(__dirname, '..', 'dist', 'FileSaver.js'), 'utf8')
  const min = require('fs').readFileSync(path.join(__dirname, '..', 'dist', 'FileSaver.min.js'), 'utf8')
  assert.ok(umd.includes('SamsungBrowser'), 'UMD missing SamsungBrowser check')
  assert.ok(min.includes('SamsungBrowser'), 'min missing SamsungBrowser check')
})

// --- 4. autoBom honoured on the object-URL path (#751 / #600) --------------
test('object-URL path applies bom(blob, opts)', () => {
  const umd = require('fs').readFileSync(path.join(__dirname, '..', 'dist', 'FileSaver.js'), 'utf8')
  assert.ok(/createObjectURL\(bom\(blob, opts\)\)/.test(umd), 'UMD object-URL path does not apply bom()')
})

// --- 5. SSR safety: requiring the UMD in Node must not touch the DOM -------
test('UMD loads in Node without DOM globals', () => {
  // require() at the top already proves this — if HTMLAnchorElement or
  // navigator were touched unconditionally, this file would have crashed.
  assert.ok(true)
})

// --- 6. ESM named export exists in src (#602) ------------------------------
test('src has named ESM export', () => {
  const src = require('fs').readFileSync(path.join(__dirname, '..', 'src', 'FileSaver.js'), 'utf8')
  assert.ok(/export \{ saveAs \}/.test(src), 'src missing `export { saveAs }`')
})

// --- 7. package.json points bundlers at the ESM source --------------------
test('package.json declares module entry', () => {
  const pkg = require(path.join(__dirname, '..', 'package.json'))
  assert.strictEqual(pkg.module, 'src/FileSaver.js')
  assert.strictEqual(pkg.name, 'jinnang')
})

console.log(`\n${passed} passed`)
