// app/plugins/element-loading.client.ts
import { createElementLoading } from '~/shared/ui/loading'

export default defineNuxtPlugin(() => {
  const loading = createElementLoading()
  return {
    provide: { loading },
  }
})
