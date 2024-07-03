import type { NitroFetchRequest } from 'nitropack';
import type { FetchOptions } from 'ofetch';

interface Params {
  url: NitroFetchRequest;
  params: FormData | FetchOptions<any>;
  method: 'GET' | 'POST';
  contentType: string | undefined;
  responseTypeText: 'json'
}

export async function useCustomApi({
  method,
  url,
  params,
  contentType,
  responseTypeText
}: Params) {
  const env = useRuntimeConfig()
  const requestURL = env.public.API_BASE + url
  const headers = {
    'Content-Type': contentType || 'form-data',
  }
  try {
    const { data } = await useFetch(requestURL, {
      method,
      responseType: responseTypeText,
      onRequest({ request, options }) {
        if (method === 'POST') {
          options.body = params
        } else {
          options.headers = headers
        }
      }
    })
    return  JSON.parse(JSON.stringify(data.value))
  } catch (error) {
    console.error('Error occurred:', error)
    throw new Error('Failed to fetch data from the API')
  }
}