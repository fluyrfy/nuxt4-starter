// app/shared/api/http.ts
import { apiClient } from './client'
import { getAuthHeaders } from './tokens'
import type { AppApiOptions, ApiError } from './types'

// 可選：把顯示 Loading 交由 UI 層的 composable（避免 API 依賴 Element）
const startLoading = () => {
  if (import.meta.client) useNuxtApp().$loading?.start?.()
}
const stopLoading = () => {
  if (import.meta.client) useNuxtApp().$loading?.stop?.()
}

export async function http<T = unknown>(opts: AppApiOptions): Promise<T> {
  const {
    url,
    method = 'GET',
    body,
    auth = true,
    admin = false,
    apiType = 'DEFAULT',
    contentType,
    showLoading = false,
    onUnauthorized,
  } = opts

  const config = useRuntimeConfig()
  const router = useRouter()

  // 依 apiType 決定 baseURL
  const pathPrefix = '/api/binggueamber'
  const baseURL =
    apiType === 'YUNTEK'
      ? (config.public.YUNTEK_API_BASE as string) + pathPrefix
      : apiType === 'CHISU'
        ? (config.public.CHISU_API_BASE as string)
        : (config.public.API_BASE as string)

  // Headers
  const headers: Record<string, string> = {}
  if (auth) Object.assign(headers, getAuthHeaders({ admin }))

  // Content-Type（若 body 是 FormData 就不要設）
  if (contentType) {
    headers['Content-Type'] = contentType
  } else if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }

  try {
    if (showLoading) startLoading()
    return await apiClient<T>({ url, method, body, headers, baseURL })
  } catch (e) {
    const err = e as ApiError
    if (err.status === 401) {
      if (onUnauthorized) onUnauthorized()
      else router.push('/login')
    }
    // 可在這裡做全域錯誤彈窗轉譯（交由呼叫端處理也 ok）
    throw err
  } finally {
    if (showLoading) stopLoading()
  }
}
