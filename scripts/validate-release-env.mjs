import fs from 'node:fs'
import path from 'node:path'

const envPath = path.resolve(process.cwd(), '.env')
const env = { ...process.env }

if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const index = trimmed.indexOf('=')
    if (index === -1) continue
    const key = trimmed.slice(0, index).trim()
    const value = trimmed.slice(index + 1).trim().replace(/^['"]|['"]$/g, '')
    if (!(key in env)) env[key] = value
  }
}

const errors = []
const apiBaseUrl = String(env.VITE_API_BASE_URL ?? '').trim()
const enableMock = String(env.VITE_ENABLE_MOCK ?? 'false').trim().toLowerCase()
const appName = String(env.VITE_APP_NAME ?? '').trim()

if (!appName) {
  errors.push('VITE_APP_NAME 不能为空')
}

if (enableMock !== 'false') {
  errors.push('生产构建必须设置 VITE_ENABLE_MOCK=false，避免打包 demo-token/mock 数据')
}

if (!apiBaseUrl || apiBaseUrl === '/') {
  errors.push('生产构建必须设置真实 VITE_API_BASE_URL，不能使用空值或 /')
}

if (/example\.com|your-domain|your-api-domain|localhost|127\.0\.0\.1/i.test(apiBaseUrl)) {
  errors.push(`VITE_API_BASE_URL 看起来不是生产地址：${apiBaseUrl}`)
}

if (errors.length) {
  console.error('Release environment validation failed:')
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log('Release environment validation passed')
