<template>
  <div class="userSettingsGeneral">
    <div class="userSettingsGeneral_select">
      <div v-for="(item, index) in generalList" :key="index" class="selectItem">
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
        <el-button
          v-else-if="item.type === 2"
          class="origin"
          @click="handleButtonClick(item)"
        >
          {{ item.btnText }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useUtils } from '@/composables/useUtils'
const { generalList } = useUtils()
const handleButtonClick = (item: any) => {
  if (item.method) {
    item.method()
  }
}
</script>

<style lang="scss">
.userSettingsGeneral {
  .selectItem {
    height: 40px;
    @include flex(center, space-between);
    border-radius: 8px;
    background: #fff;
    padding: 0 10px;
    &_label {
      min-width: 60px;
      color: #2f2f2f;
      flex-shrink: 0;
      margin-right: 8px;
    }
    .el-select {
      max-width: 100px;
      &__wrapper {
        box-shadow: none;
        span {
          font-size: 14px;
          color: #7e7e7e;
        }
      }
      &__icon {
        font-size: 10px;
      }
    }
    .origin {
      width: 100%;
      height: 32px;
      max-width: 100px;
      border-radius: 8px;
      border: 1px solid #1b6fee;
      span {
        color: #1b6fee;
      }
    }
  }
  .selectItem + .selectItem {
    margin-top: 10px;
  }
}
</style>
