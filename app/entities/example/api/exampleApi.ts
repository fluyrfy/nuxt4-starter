import { appApiClient } from '~/app/api/apiService'

export const exampleApi = {
  getAll: () =>
    appApiClient({
      url: '/examples',
      method: 'GET',
    }),

  create: (data: any) =>
    appApiClient({
      url: '/examples',
      method: 'POST',
      body: data,
    }),
}
