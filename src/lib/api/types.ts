export type ApiEnvelope<T> = {
  data: T;
  message?: string;
  status?: string | number;
};

export type AuthPayload = {
  auth_data: string;
};

export type AppApiEnvelope<T> = {
  ok: boolean;
  code: string;
  message: string;
  data: T;
  meta?: {
    trace_id?: string;
    server_time?: number;
  };
};

export type AppSessionPayload = {
  user?: {
    id?: number;
    email?: string;
    avatar_url?: string | null;
    is_admin?: boolean;
    is_staff?: boolean;
    banned?: boolean;
    created_at?: number | null;
    last_login_at?: number | null;
    telegram_bound?: boolean;
  };
  subscription?: {
    status?: string;
    active?: boolean;
    plan_id?: number | null;
    expired_at?: number | null;
    next_reset_at?: number | null;
    device_limit?: number | null;
    speed_limit?: number | null;
    delivery_available?: boolean;
  };
  traffic?: {
    upload?: number;
    download?: number;
    used?: number;
    total?: number;
    remaining?: number;
    usage_percent?: number;
  };
  preferences?: {
    remind_expire?: boolean;
    remind_traffic?: boolean;
  };
};

export type AppSessionOverlay = {
  user: {
    email?: string;
    avatar_url?: string | null;
  };
  subscription: {
    expired_at?: number | null;
  };
  traffic: {
    total?: number;
    download?: number;
  };
  preferences: {
    remind_expire?: boolean;
    remind_traffic?: boolean;
  };
};

export type AppDashboardPayload = {
  session_summary?: {
    user?: AppSessionPayload['user'];
  };
  subscription_summary?: AppSessionPayload['subscription'];
  traffic_summary?: AppSessionPayload['traffic'];
  orders_summary?: {
    unpaid_count?: number;
    pending_count?: number;
    latest?: Array<{
      trade_no?: string;
      status?: number;
      period?: string | null;
      total_amount?: number;
      created_at?: number;
    }>;
  };
  tickets_summary?: {
    open_count?: number;
    latest?: Array<{
      id?: number;
      level?: string | null;
      reply_status?: number;
      status?: number;
      subject?: string;
      created_at?: number;
      updated_at?: number;
    }>;
  };
  notices?: Array<{
    id?: number;
    title?: string;
    created_at?: number;
    updated_at?: number;
  }>;
  support?: Record<string, unknown>;
};

export type AppDashboardOverlay = {
  user: {
    email?: string;
    avatar_url?: string | null;
  };
  subscription: {
    expired_at?: number | null;
    next_reset_at?: number | null;
    device_limit?: number | null;
  };
  traffic: {
    upload?: number;
    download?: number;
    used?: number;
    total?: number;
    remaining?: number;
    usage_percent?: number;
  };
  orders: {
    unpaid_count?: number;
    pending_count?: number;
  };
  tickets: {
    open_count?: number;
  };
  notices: Array<{
    id?: number;
    title?: string;
    created_at?: number;
    updated_at?: number;
  }>;
};

export type SessionSnapshot = {
  user: UserInfo;
  subscribe: SubscribeInfo | null;
};

export type UserInfo = {
  email: string;
  phone?: string | null;
  balance: number;
  commission_balance?: number;
  avatar_url?: string | null;
  plan?: string | null;
  plan_id?: number | null;
  plan_name?: string | null;
  membership_status?: 'expired' | 'normal' | 'month' | 'quarter' | 'year' | string | null;
  membership_label?: string | null;
  subscription_status?: string | null;
  is_member?: boolean;
  can_connect?: boolean;
  expired_at?: number | null;
  transfer_enable?: number;
  u?: number;
  d?: number;
  device_limit?: number | null;
  remind_expire?: number | boolean;
  remind_traffic?: number | boolean;
};

export type SubscribeInfo = {
  subscribe_url: string;
  token?: string;
  transfer_enable?: number;
  u?: number;
  d?: number;
  expired_at?: number | null;
  plan?: string | null;
  plan_id?: number | null;
  plan_name?: string | null;
  membership_status?: 'expired' | 'normal' | 'month' | 'quarter' | 'year' | string | null;
  membership_label?: string | null;
  subscription_status?: string | null;
  is_member?: boolean;
  can_connect?: boolean;
  device_limit?: number | null;
};

export type Plan = {
  id: number;
  name: string;
  content?: string | null;
  transfer_enable?: number | null;
  month_price?: number | null;
  quarter_price?: number | null;
  half_year_price?: number | null;
  year_price?: number | null;
  two_year_price?: number | null;
  three_year_price?: number | null;
  onetime_price?: number | null;
  reset_price?: number | null;
};

export type OrderPlan = {
  id: number;
  name: string;
  transfer_enable: number;
  month_price?: number | null;
  quarter_price?: number | null;
  half_year_price?: number | null;
  year_price?: number | null;
  onetime_price?: number | null;
  reset_price?: number | null;
};

export type Order = {
  trade_no: string;
  total_amount: number;
  status: number;
  period: string;
  created_at: number;
  plan: OrderPlan;
};

export type OrderDetail = {
  trade_no: string;
  status: number;
  period: string;
  created_at: number;
  plan: OrderPlan;
  total_amount: number;
  balance_amount: number;
  discount_amount: number;
  handling_amount: number;
};

export type PaymentMethod = {
  id: number;
  name: string;
  icon: string;
};

export type KnowledgeArticle = {
  id: number;
  title: string;
  body?: string;
  updated_at?: number;
};

export type Notice = {
  id: number;
  title: string;
  content: string;
  created_at?: number;
};

export type Ticket = {
  id: number;
  subject: string;
  status: number;
  level: number;
  reply_status: number;
  created_at: number;
  updated_at: number;
};

export type TicketMessage = {
  id?: number;
  message: string;
  created_at: number;
  is_me: boolean;
};

export type TicketDetail = {
  id: number;
  subject: string;
  status: number;
  level: number;
  reply_status: number;
  created_at: number;
  updated_at: number;
  message: TicketMessage[];
};

export type InviteStat = {
  codes: Array<{ code: string; status: number; created_at: number }>;
  stat: {
    commission_balance: number;
    commission_pending: number;
    invite_count: number;
  };
};

export type NodeStatus = {
  id: number | string;
  name: string;
  location?: string | null;
  group?: string | null;
  network?: string | null;
  tags?: string[];
  rate?: number | null;
  online: boolean;
  latency?: number | null;
  load?: number | null;
  loss?: number | null;
  last_checked?: number | null;
  remarks?: string | null;
};

export type TrafficLog = {
  upload: number;
  download: number;
  total: number;
  record_at: number;
  server_rate: number;
};
