<template>
  <div class="dashboard">
    <div class="dashboard_body" :class="{ collapsed: collapseStore.collapse }">
      <div class="dashboard_body--tool">
        <div class="searchInput">
          <img
            class="icon"
            src="public/icon/icons_searched-for.svg"
            alt="searchInput"
          />
          <el-input v-model="searchInput" placeholder="Search" />
        </div>
        <el-radio-group v-model="styleType" class="styleBtn">
          <el-radio-button :value="1">
            <img src="public/icon/List_icon.png" alt="" />
          </el-radio-button>
          <el-radio-button :value="2">
            <img src="public/icon/grid_icon.png" alt="" />
          </el-radio-button>
        </el-radio-group>
      </div>
      <div class="dashboard_body--content">
        <div class="bannerItem">
          <client-only>
            <Swiper
              :pagination="true"
              :navigation="true"
              :modules="modules"
              :space-between="10"
            >
              <swiper-slide>
                <img src="public/img/Banner.png" alt="" />
              </swiper-slide>
              <swiper-slide>
                <img src="public/img/Banner.png" alt="" />
              </swiper-slide>
            </Swiper>
          </client-only>
        </div>
        <div class="contentItem">
          <div class="contentItem_header">
            <h5>{{ $t('custServCount') }}</h5>
          </div>
          <div class="contentItem_body">
            <img src="public/img/WelcomeBackYGP.png" alt="" />
          </div>
        </div>
        <!-- 資料庫提示詞 -->
        <div class="contentItem">
          <div class="contentItem_header">
            <h5>{{ $t('DBHint') }}</h5>
            <div class="contentItem_header--tool">
              <el-tooltip
                class="box-item"
                effect="dark"
                content="新增提示詞"
                placement="bottom"
              >
                <el-button @click="addTask">
                  <img src="public/icon/icons_systme.svg" alt="" />
                </el-button>
              </el-tooltip>
            </div>
          </div>
          <div class="contentItem_body">
            <div class="contentItem_body--item">
              <div class="taskList" :class="computedClass">
                <!-- 橫向 -->
                <client-only v-if="styleType === 2">
                  <Swiper :slides-per-view="'auto'" :space-between="10">
                    <swiper-slide
                      v-for="(item, index) in taskList"
                      :key="index"
                      class="taskList_item"
                      @click="clickTaskItem(item)"
                      :class="{ selected: hasBeenSelected(item) }"
                    >
                      <template v-if="!item.edit">
                        <div class="taskList_item--header">
                          <p>{{ item.topic }}</p>
                          <client-only>
                            <el-dropdown
                              trigger="click"
                              popper-class="taskList_more"
                              placement="bottom-start"
                              @click.stop
                              @visible-change="
                                (event) => handleVisibleChange(event, item)
                              "
                            >
                              <el-button
                                class="moreBtn"
                                @click.stop
                                :class="{ 'is-active': item.moreIsShow }"
                              >
                                <img src="public/icon/icons_more.png" alt="" />
                              </el-button>
                              <template #dropdown>
                                <el-dropdown-item
                                  @click.native="editTaskItem(item)"
                                  >編輯</el-dropdown-item
                                >
                                <el-dropdown-item @click="removeTaskItem(item)"
                                  >刪除</el-dropdown-item
                                >
                              </template>
                            </el-dropdown>
                          </client-only>
                        </div>
                        <div class="taskList_item--contnet">
                          {{ item.guidelines }}
                        </div>
                      </template>
                      <div v-else class="taskList_item--edit">
                        <div class="editContent">
                          <el-input
                            v-model="item.topic"
                            type="textarea"
                            placeholder="請填入主題"
                            :autosize="{ minRows: 1, maxRows: 4 }"
                          />
                          <el-input
                            v-model="item.guidelines"
                            type="textarea"
                            :autosize="{ minRows: 3, maxRows: 6 }"
                            placeholder="請填入內文"
                          />
                        </div>
                        <div class="edit_footer" @click.stop>
                          <el-button @click="getGuidelinesList()">
                            取消
                          </el-button>
                          <el-button @click="guidelinesCreate(item)">
                            儲存
                          </el-button>
                        </div>
                      </div>
                    </swiper-slide>
                  </Swiper>
                </client-only>
                <!--列表-->
                <template v-if="styleType === 1">
                  <div
                    v-for="(item, index) in taskList"
                    :key="index"
                    class="taskList_item"
                    @click="clickTaskItem(item)"
                    :class="{ selected: hasBeenSelected(item) }"
                  >
                    <template v-if="!item.edit">
                      <div class="taskList_item--header">
                        <p>{{ item.topic }}</p>
                        <client-only>
                          <el-dropdown
                            trigger="click"
                            popper-class="taskList_more"
                            placement="bottom-start"
                            @click.stop
                            @visible-change="
                              (event) => handleVisibleChange(event, item)
                            "
                          >
                            <el-button
                              class="moreBtn"
                              @click.stop
                              :class="{ 'is-active': item.moreIsShow }"
                            >
                              <img src="public/icon/icons_more.png" alt="" />
                            </el-button>
                            <template #dropdown>
                              <el-dropdown-item
                                @click.native="editTaskItem(item)"
                                >編輯</el-dropdown-item
                              >
                              <el-dropdown-item @click="removeTaskItem(item)"
                                >刪除</el-dropdown-item
                              >
                            </template>
                          </el-dropdown>
                        </client-only>
                      </div>
                      <div class="taskList_item--contnet">
                        {{ item.guidelines }}
                      </div>
                    </template>
                    <div v-else class="taskList_item--edit">
                      <div class="editContent">
                        <el-input
                          v-model="item.topic"
                          type="textarea"
                          placeholder="請填入主題"
                          :autosize="{ minRows: 1, maxRows: 4 }"
                        />
                        <el-input
                          v-model="item.guidelines"
                          type="textarea"
                          :autosize="{ minRows: 3, maxRows: 6 }"
                          placeholder="請填入內文"
                        />
                      </div>
                      <div class="edit_footer" @click.stop>
                        <el-button @click="getGuidelinesList()">取消</el-button>
                        <el-button @click="guidelinesCreate(item)">
                          儲存
                        </el-button>
                      </div>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="dashboard_ygpAi">
      <Header />
      <div class="dashboard_ygpAi--Ai">
        <DialogBox
          :taskContentClick="taskContentClick"
          @get-guidelines-list="getGuidelinesList"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Navigation, Pagination } from 'swiper/modules'
import { useCollapseStore } from '~/stores/collapse'
const collapseStore = useCollapseStore()
const searchInput = ref<string>('')
const styleType = ref<number>(2)
const computedClass = computed(() => ({
  list: styleType.value === 1,
  grid: styleType.value === 2,
}))
const modules = ref([Navigation, Pagination])
const taskContentClick = ref<any>([])
const isEditing = (item: any) => {
  return item.list && item.list.some((task: any) => task.edit === true)
}
const taskList = ref<any>([])

useHead({
  link: [
    // 資源發現 → 加入載入佇列 → 依優先級排序 → 執行載入
    // (preload)     (排入佇列)    (priority)     (實際載入)
    {
      rel: 'preload',
      as: 'image',
      href: '/logoGIF/loading.gif',
      fetchpriority: 'high',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/logoGIF/opening.gif',
      fetchpriority: 'high',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/logo.gif',
      fetchpriority: 'high',
    },
  ],
})

// 取得資料庫提示詞
const getGuidelinesList = async () => {
  const res = await frontendApi().get_guidelines()
  if (res && res.data) {
    taskList.value = res.data
  } else {
    taskList.value = []
  }
}
// 手動新增提示詞
const guidelinesCreate = async (val: any) => {
  const obj = {
    user_id: 1,
    topic: val.topic,
    guidelines: val.guidelines,
  }
  let res: any = null
  if (val.id) {
    res = await frontendApi().guidelines_update(obj, val.id)
  } else {
    res = await frontendApi().guidelines_create(obj)
  }
  getGuidelinesList()
}
const addTask = () => {
  const obj = {
    user_id: 1,
    topic: '',
    guidelines: '',
    edit: true,
    moreIsShow: false,
  }
  taskList.value.unshift(obj)
}
const clickTaskItem = (item: any) => {
  if (item.edit) return
  // 檢查是否已經選擇了該項目
  const hasIndex = taskContentClick.value.findIndex(
    (task: any) => task.id === item.id,
  )
  if (hasIndex !== -1) {
    taskContentClick.value.splice(hasIndex, 1)
  } else {
    taskList.value.forEach((task: any) => {
      const index = taskContentClick.value.findIndex(
        (val: any) => val.id === task.id,
      )
      if (index !== -1) {
        taskContentClick.value.splice(index, 1)
      }
    })
    taskContentClick.value.push(item)
  }
}
const hasBeenSelected = (item: any) => {
  const hasOne = taskContentClick.value.some((task: any) => task.id === item.id)
  return hasOne
}
const editTaskItem = (item: any) => {
  item.edit = !item.edit
  item.moreIsShow = false
}
const removeTaskItem = async (val: any) => {
  const url = `${val.id}?user_id=1`
  const res = await frontendApi().guidelines_delete(url)
  getGuidelinesList()
}
const handleVisibleChange = (val: boolean, item: any) => {
  item.moreIsShow = val
}

onMounted(() => {
  getGuidelinesList()
})
</script>

<style lang="scss">
.dashboard {
  height: 100%;
  width: 100%;
  @include flex(start, start, row);
  &_body {
    width: 50%;
    height: 100%;
    padding-right: 10px;
    margin-right: 10px;
    transition: width 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    &.collapsed {
      width: 0;
      padding: 0;
      margin: 0;
      & * {
        display: none;
      }
    }
  }
  &_body--tool {
    height: 36px;
    border-radius: 30px;
    padding: 0 5px;
    background: #eaf2f8;
    @include flex(center, flex-start);
    .searchInput {
      width: 100%;
      height: 26px;
      @include flex(center, flex-start);
      border-radius: 30px;
      background: #fff;
      padding: 0 8px;
      .icon {
        width: 24px;
        flex-shrink: 0;
        margin-right: 8px;
      }
      .el-input__wrapper {
        box-shadow: none;
        padding: 0;
        .el-input__inner {
          height: 20px;
          line-height: 20px;
          font-size: 14px;
          color: #999999;
          &::placeholder {
            color: #d1d1d1;
          }
        }
      }
    }
    .styleBtn {
      flex-shrink: 0;
      margin-left: 10px;
      border-radius: 10px;
      padding: 2px;
      background: #e9e7e6;
      @include flex(center, flex-start);
      .el-radio-button__inner {
        width: 26px;
        height: 22px;
        padding: 0;
        border-radius: 8px;
        @include flex;
        background: transparent;
        border: 0;
        box-shadow: none;
        img {
          filter: grayscale(100%) brightness(80%);
          opacity: 0.6;
        }
      }
      .el-radio-button.is-active {
        .el-radio-button__inner {
          background: #fff;
          img {
            filter: grayscale(0%) brightness(100%);
            opacity: 1;
          }
        }
      }
    }
  }
  &_body--content {
    height: calc(100% - 46px);
    margin-top: 10px;
    overflow-y: auto;
    overflow-x: hidden;
    padding-right: 4px;
    &::-webkit-scrollbar {
      width: 5px;
      z-index: 10;
      background: transparent;
    }
    &::-webkit-scrollbar-thumb {
      background: #c5c5c5af;
      border-radius: 8px;
    }
    .bannerItem {
      .swiper-slide {
        width: 100%;
        img {
          width: 100%;
          display: block;
        }
      }
      .swiper-button-prev,
      .swiper-button-next {
        width: 12px;
        height: 12px;
        background: #000;
        color: #fff;
        border-radius: 50%;
        &::after {
          font-size: 6px;
        }
      }
      .swiper-button-next {
        top: auto;
        right: 20px;
        bottom: 15px;
      }
      .swiper-button-prev {
        left: auto;
        top: auto;
        right: 74px;
        bottom: 15px;
      }
      .swiper-pagination {
        height: 12px;
        width: auto;
        left: auto;
        right: 38px;
        bottom: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 4.5px;
        border-radius: 30px;
        background: #111317;
        .swiper-pagination-bullet {
          width: 5px;
          height: 5px;
          background-color: #d9d9d9;
          opacity: 1;
          margin-bottom: 0;
          margin: 0 3px;
        }
        .swiper-pagination-bullet-active {
          background-color: #ff243d;
        }
      }
    }
    .contentItem {
      margin-top: 10px;
      &_header {
        padding-bottom: 5px;
        @include flex(center, flex-start);
        border-bottom: 1px solid #7e7e7e;
        h5 {
          width: 100%;
          color: #999;
        }
        &--tool .el-button {
          width: 24px;
          height: 24px;
          padding: 0;
          border: 0;
          border-radius: 50%;
          flex-shrink: 0;
          img {
            filter: grayscale(100%);
            transition: filter 0.3s ease-in-out;
          }
          &:hover {
            img {
              filter: grayscale(0%);
            }
            background-color: #54a1f259;
          }
        }
      }
      &_body {
        margin-top: 10px;
        img {
          width: 100%;
        }
      }
      &_body--item {
        margin-bottom: 10px;
        .taskList {
          @include flex(stretch, flex-start);
          &.list {
            flex-direction: column;
            .taskList_item {
              width: 100%;
              border-radius: 8px;
              flex-direction: column;
              padding: 4px 6px;
              margin-bottom: 10px;
              &--header {
                @include flex(center, space-between);
                padding: 5px 0;
                border-bottom: 1px solid #e1e1e1;
                position: relative;
                p {
                  font-size: 16px;
                  color: #717171;
                }
                .moreBtn {
                  width: 24px;
                  height: 24px;
                  flex-shrink: 0;
                  margin-left: 4px;
                  border-radius: 50%;
                  &.is-active,
                  &:hover {
                    background: rgba(27, 111, 238, 0.08);
                  }
                }
              }
              &--contnet {
                padding: 5px 0;
                display: -webkit-box;
                -webkit-line-clamp: 3; // 限制显示三行
                line-clamp: 3;
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
                font-size: 16px;
                color: #7a7a7a;
              }
            }
          }
          &.grid {
            .swiper {
              width: 100%;
              margin: 0px;
              padding: 4px 0;
              .taskList_item {
                width: auto;
                width: 200px;
                border-radius: 8px;
                padding: 4px 6px;
                box-shadow: 0px 4px 4px 0px rgba(0, 41, 102, 0.25);
                &--header {
                  @include flex(center, space-between);
                  padding: 5px 0;
                  border-bottom: 1px solid #e1e1e1;
                  p {
                    font-size: 16px;
                    color: #717171;
                  }
                  .moreBtn {
                    width: 24px;
                    height: 24px;
                    flex-shrink: 0;
                    margin-left: 4px;
                    border-radius: 50%;
                    &.is-active,
                    &:hover {
                      background: rgba(27, 111, 238, 0.08);
                    }
                  }
                }
                &--contnet {
                  padding: 5px 0;
                  display: -webkit-box;
                  -webkit-line-clamp: 3; // 限制显示三行
                  line-clamp: 3;
                  -webkit-box-orient: vertical;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  font-size: 16px;
                  color: #7a7a7a;
                }
              }
            }
          }
          &_item {
            width: 100%;
            border: 1px solid #e1e1e1;
            background: #efefef;
            transition: all 0.2s ease-in;
            cursor: pointer;
            &.selected {
              background: #fff;
            }
          }

          &_item--edit {
            height: 100%;
            padding: 6px 2px;
            .editContent {
              height: calc(100% - 46px);
            }
            .edit_footer {
              @include flex;
              margin-top: 20px;
              .el-button {
                width: 100%;
                height: 26px;
                border-radius: 8px;
                font-size: 14px;
                color: #2f2f2f;
                margin: 0;
                border-radius: 0 0 8px 0;
                background: linear-gradient(180deg, #7098ff 0%, #366fff 100%);
                span {
                  color: #fff;
                  font-size: 16px;
                }
                &:first-child {
                  background: #ffffff;
                  border-radius: 0 0 0 8px;
                  span {
                    color: #1b6fee;
                  }
                }
              }
            }
            .el-textarea {
              margin-top: 4px;
              .el-textarea__inner {
                border-radius: 3px;
                padding: 5px;
                box-shadow: 0 0 0 1px #e1e1e1 inset;
              }
            }
            .el-input__wrapper {
              border-radius: 3px;
              padding: 0 5px;
              box-shadow: 0 0 0 1px #e1e1e1 inset;
              .el-input__inner {
                height: 26px;
                line-height: 26px;
                font-size: 16px;
                color: #2f2f2f;
              }
            }
          }
        }
      }
    }
  }
  &_ygpAi {
    width: 50%;
    height: 100%;
    // padding-left: 10px;
    flex-grow: 1;
    &--Ai {
      height: calc(100% - 46px);
      margin-top: 10px;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid #e1e1e1;
      box-shadow: 1px 3px 4px 0px rgba(0, 41, 102, 0.15);
    }
  }
}

.el-dropdown__popper.taskList_more {
  width: 70px;
  .el-dropdown-menu__item {
    padding: 6px 8px;
    font-size: 14px;
    color: #2f2f2f;
    border-bottom: 1px solid #e1e1e1;
    &:hover {
      background: rgba(27, 111, 238, 0.08);
      color: #1b6fee;
    }
    &:last-child {
      border-bottom: 0;
    }
  }
}
</style>
