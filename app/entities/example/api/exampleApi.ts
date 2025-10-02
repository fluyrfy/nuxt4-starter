// app/entities/example/api/exampleApi.ts
import { apiClient } from '~/shared/api/client'
import type { ExampleCreateDto } from './types'

export const exampleApi = {
  getAll: () =>
    apiClient({
      url: '/examples',
      method: 'GET',
    }),

  create: (data: ExampleCreateDto) =>
    apiClient({
      url: '/examples',
      method: 'POST',
      body: data,
    }),
}
