import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

test('Vercel serves the app for the My Dao deep link without a catch-all rewrite', () => {
  const { rewrites } = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))
  assert.deepEqual(rewrites, [{ source: '/path', destination: '/index.html' }])
  assert.equal(JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8')).trailingSlash, false)
})
