// app/shared/ui/loading.ts
export function createElementLoading() {
  let inst: any = null
  return {
    start() {
      if (!import.meta.client || inst) return
      const { ElLoading } = globalThis as any
      inst = ElLoading?.service?.({
        lock: true,
        background: 'rgba(0,0,0,0.35)',
        fullscreen: true,
      })
    },
    stop() {
      if (!import.meta.client || !inst) return
      inst.close()
      inst = null
    },
  }
}
