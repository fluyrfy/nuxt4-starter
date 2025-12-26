// app/shared/api/client.ts
import { useNotifyStore } from '~/stores/notify'
import type { ApiError } from './types'

export interface ApiOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: any
  headers?: Record<string, string>
  baseURL?: string
  responseType?: 'json' | 'blob'
  onUnauthorized?: () => void
  onError?: (error: unknown) => void
}

export async function apiClient<T = unknown>({
  url,
  method = 'GET',
  body,
  query,
  headers = {},
  baseURL = '',
  notify = true,
  responseType,
  filename,
  onError,
}: ApiRequest): Promise<T> {
  const notifier = import.meta.client ? useNotifyStore() : null
  try {
    // 如果是 blob，改用原生 fetch
    if (responseType === 'blob') {
      const fullUrl = baseURL + url
      const queryString = query
        ? `?${new URLSearchParams(query as Record<string, string>).toString()}`
        : ''

      const response = await fetch(fullUrl + queryString, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
      })

      if (!response.ok) {
        let errorMessage = response.statusText
        try {
          const error = await response.json()
          errorMessage = error.message || errorMessage
        } catch {
          // 不是 JSON，用預設訊息
        }
        throw {
          status: response.status,
          message: errorMessage,
          data: null,
        } as ApiError
      }

      const blob = await response.blob()

      if (!blob || blob.size === 0) {
        throw new Error('Downloaded file is empty')
      }

      const blobUrl = URL.createObjectURL(blob)

      const link = document.createElement('a')
      link.href = blobUrl
      link.download = filename || `download-${Date.now()}.zip`
      link.style.display = 'none'

      document.body.appendChild(link)
      link.click()

      setTimeout(() => {
        document.body.removeChild(link)
        URL.revokeObjectURL(blobUrl)
      }, 100)
    }
    const response = await $fetch<T>(baseURL + url, {
      method,
      body,
      query,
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
    return response as T
  } catch (err: any) {
    if (typeof onError === 'function') onError(err)
    const normalized =
      err && err.status != null
        ? err
        : {
            status: 0,
            message: err?.message || 'Network Error',
            data: err?.data,
          }

    if (notify && notifier)
      notifier.push({ type: 'error', message: normalized.message })
    throw normalized
  }
}
