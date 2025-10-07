<script setup lang="ts">
const {
  public: { apiBase, wsBase, appVersion },
} = useRuntimeConfig()
const { t } = useI18n()
</script>

<template>
  <!-- 你的原本內容… -->

  <div class="build-info">
    <strong>{{ t('build.title') }}</strong>
    <div>API_BASE: {{ apiBase }}</div>
    <div>WS_BASE: {{ wsBase }}</div>
    <div>Version: {{ appVersion }}</div>
  </div>
</template>

<style scoped lang="scss">
.build-info {
  margin-top: 16px;
  padding: 12px;
  border: 1px dashed #ddd;
  border-radius: 8px;
  font-size: 12px;
  opacity: 0.85;
}
</style>
