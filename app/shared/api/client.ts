// app/shared/api/client.ts
import type { ApiError } from './types'

export interface ApiOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: any
  headers?: Record<string, string>
  baseURL?: string
  onUnauthorized?: () => void
  onError?: (error: unknown) => void
}

export async function apiClient<T = unknown>({
  url,
  method = 'GET',
  body,
  headers = {},
  baseURL = '',
  onError,
}: ApiRequest): Promise<T> {
  try {
    return await $fetch<T>(baseURL + url, {
      method,
      body,
      headers,
      onResponse({ response }) {
        // 非 2xx 統一丟錯（讓上層 http.ts 規格化）
        if (response.status < 200 || response.status >= 300) {
          throw {
            status: response.status,
            message: response._data?.message ?? response.statusText,
            data: response._data,
          } as ApiError
        }
      },
    })
  } catch (err: any) {
    onError?.(err)
    // 讓呼叫端可判斷 response?.status
    throw err
  }
}
