// app/shared/api/client.ts
import type { BaseClientOptions, ApiError } from './types'

export async function apiClient<T = unknown>({
  url,
  method = 'GET',
  body,
  headers = {},
  baseURL = '',
}: BaseClientOptions): Promise<T> {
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
  } catch (err: unknown) {
    // 可能是網路或自訂丟出的 ApiError
    if (err?.status) throw err as ApiError
    throw {
      status: 0,
      message: err?.message ?? 'Network Error',
      data: err,
    } as ApiError
  }
}
