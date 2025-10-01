export interface ApiOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: any
  headers?: Record<string, string>
  baseURL?: string
  onUnauthorized?: () => void
  onError?: (error: any) => void
}

export const apiClient = async <T = any>({
  url,
  method = 'GET',
  body,
  headers = {},
  baseURL = '',
  onUnauthorized,
  onError,
}: ApiOptions): Promise<T> => {
  try {
    const data = await $fetch<T>(baseURL + url, {
      headers,
      method,
      body,
      onResponse({ response }) {
        if (response.status === 401) {
          onUnauthorized?.()
          throw new Error('Unauthorized')
        }
        if (response.status !== 200) {
          throw response._data
        }
      },
    })
    return data
  } catch (error) {
    onError?.(error)
    throw error
  }
}
