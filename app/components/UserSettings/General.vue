<template>
  <div class="userSettingsGeneral">
    <div class="userSettingsGeneral_user">
      <!--工作空間-->
      <div class="userEdit">
        <div class="userEdit_header">
          <p>{{ $t('workspace') }}</p>
        </div>
        <div class="userEdit_element">
          <el-input v-model="workspaceName" />
          <span class="userEdit_element--span">{{ $t('workspaceSpan') }}</span>
        </div>
      </div>
      <!--工作空間-->
      <div class="userEdit">
        <div class="userEdit_header">
          <p>{{ $t('userImg') }}</p>
        </div>
        <div class="userEdit_element">
          <el-upload
            :action="env.public.API_BASE + '/file/upload'"
            :show-file-list="false"
            :before-upload="beforeImgUpload"
          >
            <el-button>
              <img src="/logo.gif" alt="" />
            </el-button>
          </el-upload>
          <span class="userEdit_element--span">{{ $t('uploadPictures') }}</span>
        </div>
      </div>
    </div>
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
const env = useRuntimeConfig()
import { useUtils } from '@/composables/useUtils'
const { generalList } = useUtils()
const workspaceName = ref(`yunteng's YGP`)
const handleButtonClick = (item: any) => {
  if (item.method) {
    item.method()
  }
}
const beforeImgUpload = (file: any) => {
  const allowedTypes = [
    'image/jpeg', // jpg, jpeg
    'image/gif', // gif
    'image/png', // png
  ]
  const isAllowed = allowedTypes.includes(file.type)
  if (!isAllowed) {
    return false
  }
}
</script>

<style lang="scss">
.userSettingsGeneral {
  .userEdit {
    padding: 0 0 10px 0;
    &_header {
      height: 36px;
      @include flex(center, flex-start);
    }
    &_element {
      padding: 10px 0;
      border-top: 1px solid #e1e1e1;
      border-bottom: 1px solid #e1e1e1;
      .el-input__wrapper {
        height: 36px;
        line-height: 36px;
        border-radius: 6px;
        background: #fff;
        padding: 0 8px;
        font-size: 16px;
        color: #2f2f2f;
        box-shadow: 0 0 0 1px #7e7e7e;
      }
      .el-upload .el-button {
        width: 50px;
        height: 50px;
        width: 50px;
        height: 50px;
        border-radius: 5px;
        padding: 4px;
        overflow: hidden;
        border: 1px solid #7e7e7ee1;
        span {
          display: block;
        }
        img {
          width: 100%;
          display: block;
        }
      }
      &--span {
        margin-top: 8px;
        font-size: 12px;
        color: #2f2f2f;
        @include flex(center, flex-start);
      }
    }
  }
}
</style>
