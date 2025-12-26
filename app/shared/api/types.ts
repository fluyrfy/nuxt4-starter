// app/shared/api/types.ts
export type ApiMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

export interface ApiError {
  status: number
  message: string
  data?: unknown
}

export interface ApiRequest {
  url: string
  method?: ApiMethod
  body?: any
  query?: Record<string, any>
  notify?: boolean
  headers?: Record<string, string>
  responseType?: 'json' | 'blob'
  baseURL?: string
  filename?: string
  onError?: (err: ApiError) => void
}

export interface BaseClientOptions<TBody = unknown> {
  url: string
  method?: ApiMethod
  body?: TBody
  headers?: Record<string, string>
  baseURL?: string
}

export type AppApiKind = 'DEFAULT' | 'YUNTEK' | 'CHISU'

export interface AppApiOptions<TBody = unknown>
  extends Omit<BaseClientOptions<TBody>, 'baseURL' | 'headers'> {
  auth?: boolean
  admin?: boolean
  apiType?: AppApiKind
  contentType?: string // 明確指定時覆蓋
  showLoading?: boolean // 交給 UI 層實作（可選）
  onUnauthorized?: () => void // 預設導向 /login
}
