// stores/example.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useExampleStore = defineStore('example', () => {
  const message = ref('Hello from Pinia!')

  function updateMessage(newMessage: string) {
    message.value = newMessage
  }

  return {
    message,
    updateMessage,
  }
})
