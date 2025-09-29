<template>
  <div class="userSettings-Notify">
    <div class="notify_select">
      <div v-for="(item, index) in notifyList" :key="index" class="selectItem">
        <p class="selectItem_label">
          {{ item.label }}
        </p>
        <el-select v-if="item.type === 1" v-model="item.theme" placeholder="">
          <el-option
            v-for="(option, index) in item.options"
            :key="index"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const notifyList = ref([
  {
    label: '我的通知',
    type: 1,
    theme: '1',
    options: [
      {
        label: '開啟',
        value: '1',
      },
      {
        label: '關閉',
        value: '2',
      },
    ],
  },
  {
    label: 'YGPilot 通知',
    type: 1,
    theme: '1',
    options: [
      {
        label: '開啟',
        value: '1',
      },
      {
        label: '關閉',
        value: '2',
      },
    ],
  },
])
</script>

<style lang="scss" scoped>
.userSettings-Notify {
  .selectItem {
    border-bottom: 1px solid #e1e1e1;
  }
}
</style>
