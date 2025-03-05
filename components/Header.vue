<template>
  <div class="defaultLayouts_header">
    <button
      class="collapse-toggle"
      :class="{ collapsed: collapseStore.collapse }"
      @click="collapseStore.toggleBlock"
    >
      <i class="bx bxs-arrow-to-left"></i>
    </button>
    <el-popover
      placement="bottom-end"
      trigger="click"
      popper-class="notificationPopover"
      :width="400"
    >
      <template #reference>
        <el-button class="notification">
          <div class="notification_img new">
            <img src="public/icon/icons_notification-grey.svg" alt="" />
          </div>
        </el-button>
      </template>
      <div class="notificationBar">
        <div class="notificationBar_item">
          <div class="notificationBar_item--icon">
            <img src="public/icon/icons_setting.svg" alt="" />
          </div>
          <div class="notificationBar_item--content">
            異地登入警告，帳戶異常或風險通知。
          </div>
          <div class="notificationBar_item--date">2025/01/23</div>
        </div>
        <div class="notificationBar_item">
          <div class="notificationBar_item--icon">
            <img src="public/icon/icons_setting.svg" alt="" />
          </div>
          <div class="notificationBar_item--content">
            我們發現系統部分功能目前異常或無法正常使用，可能對您的操作造成影響。我們的技術團隊正在全力修復中，請您耐心等待。如果您有緊急需求或其他問題，請隨時聯繫客服協助。我們對此帶來的不便深表歉意，感謝您的理解與配合。
          </div>
          <div class="notificationBar_item--date">2025/01/23</div>
        </div>
        <p class="notificationBar_span">七天前</p>
      </div>
    </el-popover>
    <el-button class="origin" @click="userDialog = !userDialog"
      ><img src="public/YGPImgLogo.svg" alt=""
    /></el-button>

    <el-dialog
      top="0"
      v-model="userDialog"
      class="userDialog"
      modal-class="custom-dialog"
      @open="openUserDialog"
      @close="closeDialog"
    >
      <div class="userDialog_header">
        <el-button class="origin" @click="userDialog = false">
          <el-icon><CloseBold /></el-icon>
        </el-button>
      </div>
      <!-- 使用者面板 -->
      <div class="userDialog_body">
        <div class="userDialog_body--list">
          <!--使用者資料-->
          <div class="userDialog_body--content userconten">
            <div class="userconten_img">
              <img src="public/YGPImgLogo.svg" alt="" />
            </div>
            <div class="userconten_data">
              <p class="name">耘騰騰</p>
              <p>yunteng@gmail.com</p>
            </div>
          </div>
          <!--目前使用量-->
          <div class="userDialog_body--content">
            <div class="progressTitle">
              <p>目前使用量</p>
              <span>已使用430/次</span>
            </div>
            <div class="progressData">
              <div class="progressData_free" :style="{ width: `${free}%` }" />
              <div
                class="progressData_usage"
                :style="{ width: `calc(5% + ${usage}%)` }"
              />
            </div>
            <div class="progressFooter">
              <div class="progressFooter_item">
                <div class="color" style="background-color: #77b2f9" />
                <p>免費使用量200</p>
              </div>
              <div class="progressFooter_item">
                <div class="color" style="background-color: #013b94" />
                <p>目前使用量</p>
              </div>
            </div>
          </div>
          <!--使用者方案版本資訊-->
          <div class="userDialog_body--content">
            <div class="userInfoItem">
              <p>使用計畫</p>
              <span>基本方案</span>
            </div>
            <div class="userInfoItem">
              <p>月費</p>
              <span>3600NT</span>
            </div>
            <div class="userInfoItem">
              <p>版本</p>
              <span>YGP_2.0</span>
            </div>
          </div>
          <!--設定-->
          <div class="settings">
            <div class="settings_header">
              <h5>設定</h5>
            </div>
            <div class="settings_content">
              <el-button
                v-for="(item, index) in settingsList"
                :key="index"
                class="settings_btn"
                :class="{ active: settingsClick === item.name }"
                @click="clickSettingsBtn(item)"
              >
                <img :src="item.icon" :alt="item.name" />
                {{ item.name }}
              </el-button>
            </div>
          </div>
        </div>
        <div class="userDialog_body--settings">
          <div class="settingsBody">
            <component v-if="settingsPage" :is="settingsPage" />
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { useCollapseStore } from '~/stores/collapse'
const collapseStore = useCollapseStore()
const free = ref<Number>(30)
const usage = ref<Number>(40)
// components
import general from '@/components/UserSettings/General.vue'
import systemPolicy from '@/components/UserSettings/SystemPolicy.vue'
import intCustomerService from '~/components/UserSettings/IntCustomerService.vue'
import notify from '@/components/UserSettings/Notify.vue'
import personnel from '@/components/UserSettings/Personnel.vue'
const settingsList = ref([
  {
    name: '設定',
    icon: '/icon/icons_setting.png',
    components: markRaw(general),
  },
  {
    name: '通知',
    icon: '/icon/icons_notification.svg',
    components: markRaw(notify),
  },
  {
    name: '人員',
    icon: '/icon/icons_personnel.svg',
    components: markRaw(personnel),
  },
  {
    name: '個人化(智能客服)',
    icon: '/icon/icons_service.svg',
    components: markRaw(intCustomerService),
  },
  {
    name: '系統政策',
    icon: '/icon/icons_setting.png',
    components: markRaw(systemPolicy),
  },
])
const settingsClick = ref<any>(null)
const settingsPage = ref<any>(null)
const userDialog = ref(false)

const clickSettingsBtn = (item: any) => {
  settingsClick.value = item.name
  settingsPage.value = item.components
}
const openUserDialog = () => {
  settingsClick.value = settingsList.value[0].name || null
  settingsPage.value = settingsList.value[0].components || null
}
const closeDialog = () => {
  settingsClick.value = null
  settingsPage.value = null
}
</script>

<style lang="scss">
.defaultLayouts_header {
  height: 36px;
  @include flex(center, flex-end);
  .collapse-toggle {
    background-color: transparent;
    border: none;
    padding: 0;
    cursor: pointer;
    color: rgb(115, 115, 115);
    font-size: 24px;
    height: 24px;
    margin-right: auto;
    transition: 0.3s all ease;
    &.collapsed {
      transform: rotate(180deg);
      transform-origin: center;
    }
  }
  .origin {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    overflow: hidden;
    span {
      color: #7e7e7e;
      font-size: 14px;
    }
    img {
      max-width: 100%;
      max-height: 100%;
    }
  }
  .el-button.notification {
    width: auto;
    padding: 6px 25px;
    border-radius: 30px;
    background: #eaf2f8;
    .notification_img.new {
      position: relative;
      @include flex;
      padding-right: 5px;
      &::before {
        content: '';
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #ec1c1f;
        position: absolute;
        top: 0;
        right: 0;
      }
    }
  }
  .el-overlay.custom-dialog {
    .el-overlay-dialog {
      animation: none;
    }
  }
  .el-dialog.userDialog {
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    background: transparent;
    @include flex(center, flex-end);
    overflow: hidden;
    .el-dialog__header {
      display: none;
    }
    .el-dialog__body {
      height: 100%;
      width: 100%;
      max-width: 1166px;
      border-radius: 30px 0 0 30px;
      padding: 0 20px 20px 20px;
      background: linear-gradient(180deg, #f7f8fa 77.5%, #fdfbf6 100%);
      overflow: hidden;
      -webkit-animation: slide-left 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)
        both;
      animation: slide-left 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
    }
    .userDialog_header {
      height: 50px;
      @include flex(center, flex-end);
      .origin {
        width: 24px;
        height: 24px;
      }
    }
    .userDialog_body {
      height: calc(100% - 50px);
      display: flex;
      &--list {
        width: 360px;
        height: 100%;
        margin-right: 20px;
        overflow: visible;
        flex-shrink: 0;
      }
      &--content {
        padding: 5px 20px;
        border-radius: 16px;
        border: 3px solid #fff;
        background: #ffffff;
        box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.1);
        backdrop-filter: blur(
          calc(var(--blur-bg_blur-layer_blur-400, 200px) / 2)
        );
        position: relative;
        margin-bottom: 10px;
        cursor: default;
        // 使用者資料
        .userconten_img {
          width: 50px;
          height: 50px;
          flex-shrink: 0;
          border-radius: 8px;
          overflow: hidden;
          @include flex(center, center);
          margin-right: 10px;
          img {
            max-width: 100%;
            max-height: 100%;
          }
        }
        .userconten_data {
          width: calc(100% - 60px);
          p {
            font-size: 14px;
            color: #2f2f2f;
            line-height: normal;
            white-space: nowrap;
            word-wrap: break-word;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .name {
            font-size: 24px;
          }
        }
        // 目前使用量
        .progressTitle {
          @include flex(center, space-between);
          p {
            font-size: 14px;
            color: #2f2f2f;
            font-weight: 500;
          }
          span {
            font-size: 14px;
            color: #2f2f2f;
          }
        }
        .progressData {
          width: 100%;
          height: 24px;
          border-radius: 8px;
          background: #efefef;
          overflow: hidden;
          margin: 5px 0;
          @include flex(center, flex-start);
          &_free {
            height: 100%;
            border-radius: 8px;
            background: #77b2f9;
            position: relative;
            z-index: 1;
          }
          &_usage {
            height: 100%;
            border-radius: 8px;
            background: #013b94;
            position: relative;
            left: -5%;
          }
        }
        .progressFooter {
          @include flex(center, space-between);
          &_item {
            @include flex(center, flex-start);
          }
          .color {
            width: 8px;
            height: 8px;
            margin-right: 3px;
          }
          p {
            font-size: 12px;
            color: #2f2f2f;
          }
        }
        // 使用者方案版本資訊
        .userInfoItem {
          @include flex(center, flex-start);
          p,
          span {
            font-size: 14px;
            font-weight: 400;
            color: #2f2f2f;
          }
          p {
            min-width: 60px;
            margin-right: 16px;
          }
        }
        .userInfoItem + .userInfoItem {
          margin-top: 8px;
        }
      }
      &--content.userconten {
        @include flex(center, flex-start);
      }
      // 設定
      .settings {
        &_header {
          height: 43px;
          padding: 0 10px;
          @include flex(center, flex-start);
          border-bottom: 1px solid #e1e1e1;
        }
        &_content {
          padding: 10px 0;
        }
        &_btn {
          margin: 0;
          padding: 0 20px;
          border-radius: 8px;
          background: #ffffff;
          transition: all 0.3s ease-in-out;
          @include flex(center, flex-start);
          span {
            font-size: 14px;
            color: #2f2f2f;
            img {
              width: 24px;
              height: 24px;
              margin-right: 8px;
              overflow: hidden;
              filter: grayscale(100%) brightness(80%);
              opacity: 0.6;
              transition: all 0.3s ease-in-out;
            }
          }
          &:hover {
            background: #eaf2f8;
            span img {
              filter: grayscale(0%) brightness(100%);
              opacity: 1;
            }
          }
        }
        &_btn.active {
          background: #eaf2f8;
          span img {
            filter: grayscale(0%) brightness(100%);
            opacity: 1;
          }
        }
        .settings_btn + .settings_btn {
          margin-top: 10px;
        }
      }
      &--settings {
        width: calc(100% - 360px);
        height: 100%;
        overflow: visible;
        border-radius: 16px;
        padding: 10px 15px;
        border: 3px solid #fff;
        background: #ffffff;
        box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.1);
        .settingsBody {
          height: 100%;
          overflow: auto;
          padding: 0 5px;
          &::-webkit-scrollbar {
            width: 5px;
            z-index: 10;
            background: transparent;
          }
          &::-webkit-scrollbar-thumb {
            background: #c5c5c5af;
            border-radius: 8px;
          }
        }
        .selectItem {
          height: 50px;
          @include flex(center, space-between);
          background: #fff;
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
    }
    @-webkit-keyframes slide-left {
      0% {
        -webkit-transform: translateX(100px);
        transform: translateX(100px);
      }
      100% {
        -webkit-transform: translateX(0);
        transform: translateX(0);
      }
    }
    @keyframes slide-left {
      0% {
        -webkit-transform: translateX(100px);
        transform: translateX(100px);
      }
      100% {
        -webkit-transform: translateX(0);
        transform: translateX(0);
      }
    }
  }
}

.el-popper.notificationPopover {
  border-radius: 16px;
  background: #eaf2f8;
  padding: 10px;
  .el-popper__arrow::before {
    background: #eaf2f8;
  }
  .notificationBar {
    &_span {
      color: #1b6fee;
      @include flex(center, flex-end);
    }
    &_item {
      @include flex(flex-start);
      border-radius: 8px;
      padding: 5px 5px;
      margin-bottom: 5px;
      border: 1px solid #dfdfdf;
      background: #fbfcfc;
    }
    &_item--icon {
      flex-shrink: 0;
      padding: 0 10px 0 8px;
      position: relative;
      @include flex;
      &::after {
        content: '';
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background-color: #ec1c1f;
        position: absolute;
        top: 50%;
        left: 2px;
        transform: translate(0%, -50%);
      }
    }
    &_item--content {
      width: 100%;
      padding: 0 8px;
      font-size: 14px;
      color: #81837f;
    }
    &_item--date {
      padding: 0 8px;
      font-size: 10px;
      color: #999;
    }
  }
}
</style>
