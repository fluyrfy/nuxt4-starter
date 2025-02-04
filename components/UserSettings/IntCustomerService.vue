<template>
  <div class="intCustomerService">
    <div v-for="(item, index) in FQAList" :key="index" class="questionItem">
      <div class="question">
        <!-- Question -->
        <div class="questionItem_header">
          <span class="comment">Question</span>
          <div class="icon">
            <el-button v-if="!item.lockQ" @click="item.lockQ = !item.lockQ">
              <img src="~/public/icon/icons_notification.png" alt="" />
            </el-button>
            <el-button v-else @click="resetFQA('question', item)">
              <img src="~/public/icon/icons_reset.png" alt="" />
            </el-button>
            <el-switch
              v-model="item.show"
              style="
                --el-switch-on-color: #1b6fee;
                --el-switch-off-color: #e1e1e1;
              "
              @change="saveFQA(item)"
            />
          </div>
        </div>
        <div class="questionItem_content">
          <p v-if="!item.lockQ" class="text">{{ item.question }}</p>
          <el-input
            v-else
            v-model="item.question"
            type="textarea"
            resize="none"
            :autosize="{ minRows: 1, maxRows: 4 }"
          />
        </div>
      </div>
      <!-- Anwer -->
      <div class="anwer">
        <div class="questionItem_header">
          <span class="comment">Anwer</span>
          <div class="icon">
            <el-button v-if="!item.lockA" @click="item.lockA = !item.lockA">
              <img src="~/public/icon/icons_notification.png" alt="" />
            </el-button>
            <el-button v-else @click="resetFQA('anwer', item)">
              <img src="~/public/icon/icons_reset.png" alt="" />
            </el-button>
          </div>
        </div>
        <div class="questionItem_content">
          <p v-if="!item.lockA" class="text">{{ item.anwer }}</p>
          <el-input
            v-else
            v-model="item.anwer"
            type="textarea"
            resize="none"
            :autosize="{ minRows: 1, maxRows: 4 }"
          />
        </div>
      </div>
      <div v-if="item.lockA || item.lockQ" class="questionItem_btn">
        <el-button @click="getDataList">cancel</el-button>
        <el-button @click="saveFQA(item)">Save</el-button>
      </div>
      <div v-else class="questionItem_testAi">
        <div v-if="item.showTestAi" class="questionItem_testAi--content">
          <DialogBox />
        </div>
        <div class="questionItem_testAi--btn">
          <el-button v-if="!item.showTestAi" @click="item.showTestAi = true"
            >Test</el-button
          >
          <el-button v-else class="close" @click="item.showTestAi = false"
            >Close</el-button
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const apiList = ref<any>([
  {
    id: 19,
    question: '如何註冊帳號？',
    answer: '點選右上角「註冊」按鈕，填寫基本資料即可完成註冊。',
    resetQuestion: '如何註冊帳號？',
    resetAnswer: '點選右上角「註冊」按鈕，填寫基本資料即可完成註冊。',
    showFrontstage: true,
  },
])
const FQAList = ref<any>([])

const getDataList = async () => {
  const arr = [...apiList.value]
  const list = arr.map((item: any) => {
    return {
      id: item.id,
      question: item.question,
      resetQuestion: item.question,
      anwer: item.answer,
      resetAnswer: item.answer,
      lockQ: false,
      lockA: false,
      show: item.showFrontstage || false,
      showTestAi: false,
    }
  })
  FQAList.value = list
}

const saveFQA = async (item: any) => {
  getDataList()
}
// 重置問題或答案
const resetFQA = (type: any, item: any) => {
  if (type === 'question') {
    item.question = item.resetQuestion
  } else if (type === 'anwer') {
    item.anwer = item.resetAnswer
  }
}

onMounted(() => {
  getDataList()
})
</script>

<style lang="scss">
.intCustomerService {
  .questionItem {
    padding: 10px 5px;
    border-radius: 20px;
    background: #fff;
    &_header {
      min-height: 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .comment {
        display: flex;
        font-size: 13px;
        color: #d0cfd3;
        letter-spacing: 0.26px;
        border-radius: 23px;
        padding: 0 8px;
        border: 1px solid #d0cfd3;
      }
      .icon {
        display: flex;
        align-items: center;
        .el-button {
          width: 24px;
          height: 24px;
          min-height: auto;
          border-radius: 50%;
          &:hover {
            background: rgba(27, 111, 238, 0.1);
          }
        }
        .el-switch {
          margin-left: 10px;
          &__core {
            height: 12px;
            min-width: 24px;
            .el-switch__action {
              width: 9.5px;
              height: 9.5px;
            }
          }
        }
        .el-switch.is-checked .el-switch__core .el-switch__action {
          left: calc(100% - 10.5px);
        }
      }
    }
    &_content {
      padding: 10px;
      .text {
        font-size: 13px;
        color: #353839;
        letter-spacing: 0.32px;
      }
      .el-textarea__inner {
        border-radius: 16px;
        background: #fcfcfc;
        box-shadow: 0px 0px 20px 0px rgba(0, 0, 0, 0.15);
      }
      .anwer {
        margin-top: 10px;
      }
    }
    &_btn {
      padding: 0 10px;
      display: flex;
      align-items: center;
      margin-top: 10px;
      .el-button {
        width: 100%;
        height: 32px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        span {
          font-size: 14px;
          color: #1b6fee;
          letter-spacing: -0.14px;
        }
        &:hover {
          box-shadow: 0px 0px 4px 0px #1b6fee;
        }
      }
      .el-button + .el-button {
        margin-left: 8px;
        background: #1b6fee;
        span {
          color: #fff;
        }
      }
    }
  }
  .questionItem + .questionItem {
    margin-top: 10px;
  }
  .questionItem_testAi {
    width: 100%;
    padding: 10px 8px;
    border-radius: 16px;
    border: 1px solid #f5f5f5;
    background: #fff;
    &--content {
      height: 250px;
      border-radius: 16px;
      border: 1px solid #d1d1d1;
      overflow: hidden;
    }
    &--btn {
      width: 100%;
      margin-top: 10px;
      .el-button {
        width: 100%;
        border-radius: 8px;
        background: rgba(27, 111, 238, 0.08);
        span {
          font-size: 14px;
          color: #1b6fee;
          letter-spacing: -0.14px;
        }
      }
      .el-button.close {
        background: #1b6fee;
        span {
          color: #fff;
        }
      }
    }
  }
}
</style>
