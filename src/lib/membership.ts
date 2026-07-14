import type { SubscribeInfo, UserInfo } from '@/lib/api/types'

export type MembershipSnapshot = {
  status: 'active' | 'expired' | 'normal' | 'blocked'
  label: string
  isActive: boolean
  canConnect: boolean
  expiredAt: number | null
  deviceLimit: number | null
  rawStatus: string | null
  reason: 'active' | 'expired' | 'normal' | 'traffic_exhausted' | 'banned' | 'blocked'
}

const activeStatusLabels: Record<string, string> = {
  month: '蝴蝶月卡',
  quarter: '蝴蝶季卡',
  year: '蝴蝶年卡',
}

const negativeSubscriptionStatuses = new Set([
  'expired',
  'no_plan',
  'traffic_exhausted',
  'banned',
  'disabled',
])

function firstString(...values: Array<string | null | undefined>) {
  for (const value of values) {
    const normalized = value?.trim()
    if (normalized) return normalized
  }
  return null
}

function firstNumber(...values: Array<number | null | undefined>) {
  for (const value of values) {
    if (typeof value === 'number' && Number.isFinite(value)) return value
  }
  return null
}

function firstBoolean(...values: Array<boolean | null | undefined>) {
  for (const value of values) {
    if (typeof value === 'boolean') return value
  }
  return null
}

function isExpired(expiredAt: number | null, nowSeconds: number) {
  return expiredAt != null && expiredAt > 0 && expiredAt <= nowSeconds
}

function activeLabel(rawStatus: string | null, fallback: string | null) {
  if (rawStatus && activeStatusLabels[rawStatus]) return activeStatusLabels[rawStatus]
  return fallback && !/pro|vpn/i.test(fallback) ? fallback : '蝴蝶年卡'
}

export function getMembershipSnapshot(
  user?: UserInfo | null,
  subscribe?: SubscribeInfo | null,
  nowSeconds = Math.floor(Date.now() / 1000),
): MembershipSnapshot {
  const rawStatus = firstString(subscribe?.membership_status, user?.membership_status)?.toLowerCase() ?? null
  const subscriptionStatus = firstString(subscribe?.subscription_status, user?.subscription_status)?.toLowerCase() ?? null
  const expiredAt = firstNumber(subscribe?.expired_at, user?.expired_at)
  const deviceLimit = firstNumber(subscribe?.device_limit, user?.device_limit)
  const explicitCanConnect = firstBoolean(subscribe?.can_connect, user?.can_connect)
  const explicitIsMember = firstBoolean(subscribe?.is_member, user?.is_member)
  const fallbackPlanName = firstString(subscribe?.membership_label, user?.membership_label, subscribe?.plan_name, user?.plan_name, subscribe?.plan, user?.plan)
  const hasActiveStatus = rawStatus === 'month' || rawStatus === 'quarter' || rawStatus === 'year'
  const expired = rawStatus === 'expired' || subscriptionStatus === 'expired' || isExpired(expiredAt, nowSeconds)

  if (subscriptionStatus === 'banned' || subscriptionStatus === 'disabled') {
    return {
      status: 'blocked',
      label: '会员到期',
      isActive: false,
      canConnect: false,
      expiredAt,
      deviceLimit,
      rawStatus,
      reason: 'banned',
    }
  }

  if (subscriptionStatus === 'traffic_exhausted') {
    return {
      status: 'blocked',
      label: '会员到期',
      isActive: false,
      canConnect: false,
      expiredAt,
      deviceLimit,
      rawStatus,
      reason: 'traffic_exhausted',
    }
  }

  if (expired) {
    return {
      status: 'expired',
      label: '会员到期',
      isActive: false,
      canConnect: false,
      expiredAt,
      deviceLimit,
      rawStatus,
      reason: 'expired',
    }
  }

  if (explicitCanConnect === false || explicitIsMember === false || (subscriptionStatus && negativeSubscriptionStatuses.has(subscriptionStatus))) {
    return {
      status: 'normal',
      label: '普通用户',
      isActive: false,
      canConnect: false,
      expiredAt,
      deviceLimit,
      rawStatus,
      reason: 'normal',
    }
  }

  const active = explicitCanConnect === true || explicitIsMember === true || hasActiveStatus
  if (active) {
    return {
      status: 'active',
      label: activeLabel(rawStatus, fallbackPlanName),
      isActive: true,
      canConnect: true,
      expiredAt,
      deviceLimit,
      rawStatus,
      reason: 'active',
    }
  }

  return {
    status: 'normal',
    label: '普通用户',
    isActive: false,
    canConnect: false,
    expiredAt,
    deviceLimit,
    rawStatus,
    reason: 'normal',
  }
}

export function formatDeviceLimit(limit?: number | null) {
  if (limit == null || limit <= 0) return '设备不限'
  return `最多 ${limit} 台设备`
}
