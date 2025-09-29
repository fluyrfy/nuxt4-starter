<!-- pages/index.vue -->
<script setup lang="ts">
const { t, locale } = useI18n() // [確認] 組合式 API
</script>

<template>
  <div>
    <h1>{{ t('dashboard.title') }}</h1>
    <p>{{ t('hello') }}</p>
  </div>
</template>
