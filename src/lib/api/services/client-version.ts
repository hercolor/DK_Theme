import { apiClient } from '@/lib/api/client'
import { appConfig } from '@/lib/config'
import type { AppApiEnvelope } from '@/lib/api/types'

export type ClientVersionPlatform = 'windows' | 'macos' | 'android'

export type ClientVersionInfo = {
  platform: ClientVersionPlatform
  version: string
  raw_version?: string
  build_number?: string
  release_tag?: string
  download_url: string
  force_update?: boolean
  changelog?: string
  published_at?: number
}

export type ClientVersionCatalog = {
  selected_platform?: ClientVersionPlatform
  latest?: ClientVersionInfo
  platforms: Record<ClientVersionPlatform, ClientVersionInfo>
  generated_at?: number
}

type RawClientVersionCatalog = Partial<Omit<ClientVersionCatalog, 'platforms' | 'latest'>> & {
  latest?: Partial<ClientVersionInfo> | null
  platforms?: Partial<Record<ClientVersionPlatform, Partial<ClientVersionInfo> | null>> | null
}

function fallbackDownloadUrl(platform: ClientVersionPlatform) {
  if (appConfig.downloads.official[platform]) return appConfig.downloads.official[platform]
  if (platform === 'windows') return appConfig.downloads.v2rayN.windows || appConfig.downloads.clash.windows
  if (platform === 'macos') {
    return appConfig.downloads.v2rayN.macAppleSilicon
      || appConfig.downloads.v2rayN.macIntel
      || appConfig.downloads.clash.macAppleSilicon
      || appConfig.downloads.clash.macIntel
  }
  return 'https://github.com/MatsuriDayo/NekoBoxForAndroid/releases'
}

function fallbackPlatform(platform: ClientVersionPlatform): ClientVersionInfo {
  return {
    platform,
    version: '',
    raw_version: '',
    build_number: '',
    release_tag: '',
    download_url: fallbackDownloadUrl(platform),
    force_update: false,
    changelog: '',
    published_at: 0,
  }
}

function fallbackCatalog(): ClientVersionCatalog {
  const platforms = {
    windows: fallbackPlatform('windows'),
    macos: fallbackPlatform('macos'),
    android: fallbackPlatform('android'),
  }

  return {
    selected_platform: 'windows',
    latest: platforms.windows,
    platforms,
    generated_at: 0,
  }
}

function normalizePlatform(platform: ClientVersionPlatform, raw?: Partial<ClientVersionInfo> | null): ClientVersionInfo {
  const fallback = fallbackPlatform(platform)
  return {
    ...fallback,
    ...raw,
    platform,
    version: String(raw?.version ?? fallback.version ?? '').trim(),
    raw_version: String(raw?.raw_version ?? raw?.version ?? fallback.raw_version ?? '').trim(),
    build_number: String(raw?.build_number ?? fallback.build_number ?? '').trim(),
    release_tag: String(raw?.release_tag ?? fallback.release_tag ?? '').trim(),
    download_url: String(raw?.download_url ?? fallback.download_url ?? '').trim(),
    force_update: Boolean(raw?.force_update ?? fallback.force_update),
    changelog: String(raw?.changelog ?? fallback.changelog ?? '').trim(),
    published_at: Number(raw?.published_at ?? fallback.published_at ?? 0),
  }
}

function normalizeCatalog(raw?: RawClientVersionCatalog | null): ClientVersionCatalog {
  const fallback = fallbackCatalog()
  if (!raw) return fallback

  const platforms = {
    windows: normalizePlatform('windows', raw.platforms?.windows),
    macos: normalizePlatform('macos', raw.platforms?.macos),
    android: normalizePlatform('android', raw.platforms?.android),
  }
  const selected = raw.selected_platform && raw.selected_platform in platforms ? raw.selected_platform : fallback.selected_platform

  return {
    selected_platform: selected,
    latest: selected ? platforms[selected] : normalizePlatform('windows', raw.latest),
    platforms,
    generated_at: Number(raw.generated_at ?? 0),
  }
}

export async function getClientVersionCatalog(): Promise<ClientVersionCatalog> {
  if (appConfig.enableMock) return fallbackCatalog()

  try {
    const response = await apiClient.get<AppApiEnvelope<RawClientVersionCatalog>>('/api/app/v1/client-version')
    if (response.data.ok !== true || !response.data.data) return fallbackCatalog()
    return normalizeCatalog(response.data.data)
  } catch {
    return fallbackCatalog()
  }
}
