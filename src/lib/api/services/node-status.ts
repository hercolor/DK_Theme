import { apiClient } from '@/lib/api/client'
import { mockNodeStatuses } from '@/lib/api/mock'
import { appConfig } from '@/lib/config'
import type { ApiEnvelope, NodeStatus } from '@/lib/api/types'

type RawNodeStatus = Record<string, unknown>

function toNumber(value: unknown) {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : null
  }
  return null
}

function toStringValue(value: unknown) {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

function normalizeNodeStatus(item: RawNodeStatus, index: number): NodeStatus {
  const name =
    toStringValue(item.name) ??
    toStringValue(item.server_name) ??
    toStringValue(item.show) ??
    toStringValue(item.host) ??
    `节点 ${index + 1}`

  const statusValue = item.online ?? item.is_online ?? item.available ?? item.status
  const online = typeof statusValue === 'boolean'
    ? statusValue
    : typeof statusValue === 'number'
      ? statusValue === 1 || statusValue === 200
      : typeof statusValue === 'string'
        ? ['1', 'true', 'online', 'available', 'ok', 'healthy'].includes(statusValue.toLowerCase())
        : true

  // 后端 NodeResource 真实字段为 last_check_at；其余键名为历史兼容兜底。
  // 读不到真实检测时间时返回 null，让页面如实显示“暂无检测记录”，
  // 而不是伪装成“刚刚检测”。
  const lastChecked =
    toNumber(item.last_check_at) ??
    toNumber(item.last_checked) ??
    toNumber(item.lastCheckAt) ??
    toNumber(item.updated_at)

  const tags = Array.isArray(item.tags)
    ? item.tags.map((entry) => toStringValue(entry)).filter(Boolean) as string[]
    : []

  return {
    id: toStringValue(item.id) ?? toNumber(item.id) ?? index + 1,
    name,
    location: toStringValue(item.location) ?? toStringValue(item.area) ?? toStringValue(item.country),
    group: toStringValue(item.group) ?? toStringValue(item.group_name) ?? toStringValue(item.type),
    network: toStringValue(item.network) ?? toStringValue(item.line) ?? toStringValue(item.route),
    tags,
    rate: toNumber(item.rate),
    online,
    last_checked: lastChecked,
  }
}

export async function getNodeStatuses() {
  if (appConfig.enableMock) return mockNodeStatuses
  const response = await apiClient.get<ApiEnvelope<RawNodeStatus[]>>(appConfig.nodeStatus.apiPath)
  const data = Array.isArray(response.data.data) ? response.data.data : []
  return data.map((item, index) => normalizeNodeStatus(item, index))
}
