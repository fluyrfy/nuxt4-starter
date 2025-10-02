// app/shared/api/types.ts
export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

export interface ApiError {
  status: number
  message: string
  data?: unknown
}

export interface BaseClientOptions<TBody = unknown> {
  url: string
  method?: Method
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

export interface ExampleCreateDto {
  name: string
  description?: string
}
