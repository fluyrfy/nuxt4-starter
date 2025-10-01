import { appApiClient } from '~/app/api/apiService'

export const exampleFeatureApi = {
  performComplexAction: async (data: { exampleId: string; action: string }) => {
    return appApiClient({
      url: '/example-feature/complex-action',
      method: 'POST',
      body: data,
    })
  },

  batchProcess: async (ids: string[]) => {
    return appApiClient({
      url: '/example-feature/batch',
      method: 'POST',
      body: { ids },
    })
  },
}
