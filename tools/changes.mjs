import { watchFile, readdirSync } from 'node:fs'
export function onChange(callback) {
  for (const name of readdirSync('docs')) {
    watchFile('docs/' + name, { interval: 500 }, callback)
  }
}
