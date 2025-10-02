// app/shared/api/tokens.ts
import type { UserCookie } from '~/shared/types/cookie'

export function getAuthHeaders(params?: { admin?: boolean }) {
  const config = useRuntimeConfig()
  const user = useCookie<UserCookie>('user').value

  const headers: Record<string, string> = {}

  // 自家 yunToken（如果有）
  if (user?.yunToken) headers['talentek-auth'] = user.yunToken

  // Bearer token：admin 用 CHISU_ADMIN_TOKEN，否則用 user.token
  const token = params?.admin ? config.public.CHISU_ADMIN_TOKEN : user?.token
  if (token) headers['Authorization'] = `Bearer ${token}`

  return headers
}
