// Development and tests only. The hosted Worker receives its D1 binding from Sites.
import { DatabaseSync } from 'node:sqlite'
import { readFileSync, readdirSync } from 'node:fs'

export function openDatabase(filename = ':memory:') {
  const db = new DatabaseSync(filename)
  db.exec('PRAGMA busy_timeout = 3000')
  const dir = new URL('../drizzle/', import.meta.url)
  const scripts = readdirSync(dir)
    .filter((path) => path.endsWith('.sql'))
    .sort()
  const version = db.prepare('PRAGMA user_version').get().user_version
  for (let i = version; i < scripts.length; i++) {
    const sql = readFileSync(new URL(scripts[i], dir), 'utf8')
    db.exec('BEGIN IMMEDIATE;\n' + sql + '\nPRAGMA user_version = ' + (i + 1) + ';\nCOMMIT;')
  }
  return {
    prepare(sql) {
      const stmt = db.prepare(sql)
      return {
        bind(...values) {
          return {
            first: () => stmt.get(...values) || null,
            all: () => ({ results: stmt.all(...values) }),
          }
        },
      }
    },
    batch(statements) {
      try {
        db.exec('BEGIN IMMEDIATE')
        const results = statements.map((stmt) => stmt.all())
        db.exec('COMMIT')
        return results
      } catch (err) {
        db.exec('ROLLBACK')
        throw err
      }
    },
    close() {
      db.close()
    },
  }
}
