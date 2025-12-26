import { defineStore } from 'pinia'

export const useNotifyStore = defineStore('notify', {
  state: () => ({
    queue: [], // [{ id, type, message, ts }]
  }),
  actions: {
    push(item) {
      const now = Date.now()
      // const last = this.queue[this.queue.length - 1]
      // if (last && last.message === item.message && now - last.ts < 3000) return
      this.queue.push({
        id: now,
        ts: now,
        type: item.type || 'error',
        message: item.message || '發生錯誤',
      })
    },
    shift() {
      this.queue.shift()
    },
    clear() {
      this.queue = []
    },
  },
})
