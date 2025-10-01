import type { UserCookie } from '~/shared/types/cookie'
import { apiClient } from '~/shared/api/client'
import type { ApiOptions } from '~/shared/api/client'

let loadingCount = 0
let loadingInstance: any = null

function showLoading() {
  if (import.meta.server) return
  loadingCount++
  if (!loadingInstance) {
    loadingInstance = ElLoading.service({
      lock: true,
      background: 'rgba(0,0,0,0.8)',
      fullscreen: true,
    })
  }
}

function hideLoading() {
  if (import.meta.server) return
  loadingCount = Math.max(0, loadingCount - 1)
  if (loadingCount === 0 && loadingInstance) {
    loadingInstance.close()
    loadingInstance = null
  }
}

export interface AppApiOptions
  extends Omit<
    ApiOptions,
    'headers' | 'baseURL' | 'onUnauthorized' | 'onError'
  > {
  auth?: boolean
  contentType?: string
  apiType?: 'DEFAULT' | 'YUNTEK' | 'CHISU'
  admin?: boolean
  showLoading?: boolean
}

export const appApiClient = async <T = any>(
  options: AppApiOptions,
): Promise<T> => {
  const {
    url,
    method,
    body,
    auth = true,
    contentType,
    apiType = 'DEFAULT',
    admin = false,
    showLoading: shouldShowLoading = true,
  } = options

  const config = useRuntimeConfig()
  const router = useRouter()
  const userCookie = useCookie<UserCookie>('user')

  // Base URL
  const pathPrefix = '/api/binggueamber'
  const baseDomain = (
    apiType === 'YUNTEK'
      ? config.public.YUNTEK_API_BASE + pathPrefix
      : apiType === 'CHISU'
        ? config.public.CHISU_API_BASE
        : config.public.API_BASE
  ) as string

  // Headers
  const headers: Record<string, string> = {}

  if (auth && userCookie.value?.yunToken) {
    headers['talentek-auth'] = userCookie.value.yunToken
  }

  if (contentType) {
    headers['Content-Type'] = contentType
  }

  if (userCookie.value) {
    const token = admin
      ? config.public.CHISU_ADMIN_TOKEN
      : userCookie.value.token
    headers['Authorization'] = `BEARER ${token}`
  } else {
    router.push('/login')
    throw new Error('Unauthorized')
  }

  try {
    if (import.meta.client && shouldShowLoading) showLoading()

    return await apiClient<T>({
      url,
      method,
      body,
      headers,
      baseURL: baseDomain as string,
      onUnauthorized: () => router.push('/login'),
      onError: (error) => console.error('API Error:', error),
    })
  } finally {
    if (import.meta.client && shouldShowLoading) hideLoading()
  }
}
