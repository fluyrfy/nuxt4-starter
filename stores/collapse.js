import { defineStore } from 'pinia'
import { useRoute } from 'vue-router'
import { useRequestURL, useState } from '#app'

// url參數決定左半區塊是否折疊
export const useCollapseStore = defineStore('collapse', () => {
  const collapse = useState('collapse', () => {
    const urlParams = import.meta.server
      ? useRequestURL().searchParams
      : new URLSearchParams(window.location.search)

    return urlParams.get('collapse') === '1'
  })

  // 手動折疊左半區塊
  function toggleBlock() {
    collapse.value = !collapse.value
  }

  return { collapse, toggleBlock }
})
