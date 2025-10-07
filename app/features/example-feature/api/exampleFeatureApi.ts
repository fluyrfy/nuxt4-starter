import { apiClient } from '~/shared/api/client'

export const exampleFeatureApi = {
  performComplexAction: async (data: { exampleId: string; action: string }) => {
    return apiClient({
      url: '/example-feature/complex-action',
      method: 'POST',
      body: data,
    })
  },

  batchProcess: async (ids: string[]) => {
    return apiClient({
      url: '/example-feature/batch',
      method: 'POST',
      body: { ids },
    })
  },
}
