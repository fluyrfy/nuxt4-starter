import type { NitroFetchRequest } from 'nitropack'
import type { FetchOptions } from 'ofetch'

interface Params {
  url: NitroFetchRequest
  params: FormData | FetchOptions<any> | string | undefined
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  contentType: string | undefined
  responseTypeText: 'json'
  auth: boolean
}

export async function useCustomApi({
  method,
  url,
  params,
  contentType,
  responseTypeText,
  auth,
}: Params) {
  const env = useRuntimeConfig()
  let userCookie = ref({
    email: '',
    token: '',
    nickname: '',
  })
  userCookie = useCookie('user')
  console.log('config', env.public)
  const requestURL = env.public.API_BASE + url
  const headers: Ref<{ [key: string]: string }> = ref({})

  if (auth && userCookie.value) {
    headers.value['yuntek-auth'] = userCookie.value.token
  }

  if (contentType) {
    headers.value['Content-Type'] = contentType as string
  }

  try {
    const data: any = await $fetch(requestURL, {
      headers: headers.value,
      method,
      body: params,
      responseType: responseTypeText,
      onResponse({ response }) {
        if (response.status != 200) {
          ElMessage({
            message:
              response._data.detail || 'Failed to fetch data from the API',
            type: 'error',
            plain: true,
          })
        }
      },
    })
    return data
  } catch (error) {
    console.error('Error occurred:', error)
    throw new Error('Failed to fetch data from the API')
  }
}
