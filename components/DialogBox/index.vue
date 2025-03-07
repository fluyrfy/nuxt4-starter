<template>
  <div
    class="CMPT-dialogBox"
    :class="{ thinking: isThinking, focused: !isFocused && !isThinking }"
  >
    <div class="CMPT-dialogBox_outerLayer">
      <div class="CMPT-dialogBox_outerLayer--tool">
        <el-select
          v-model="selectedVersion"
          class="model-select"
          popper-class="custom-select-dropdown"
        >
          <el-option label="YGP" value="ygp"></el-option>
          <el-option label="YGP Pro" value="ygp-pro"></el-option>
        </el-select>
        <el-tooltip
          class="box-item"
          effect="dark"
          content="對話摘要生成提示詞"
          placement="bottom"
        >
          <el-button @click="createSnapshot">
            <img src="public/icon/icons_systme.svg" alt="" />
          </el-button>
        </el-tooltip>
        <el-tooltip
          class="box-item"
          effect="dark"
          content="重新整理對話"
          placement="bottom"
        >
          <el-button @click="closeWebSocket()">
            <img src="public/icon/icons_loop.svg" alt="" />
          </el-button>
        </el-tooltip>
      </div>
      <div
        ref="dialogBoxElement"
        class="CMPT-dialogBox_element"
        @scroll="handleScroll"
      >
        <div class="CMPT-dialogBox_element--body">
          <ClientOnly>
            <DialogBoxQuestionDialog
              :questionDialog="questionDialog"
              :isLoading="isLoading"
              :flowStatus="flowStatus"
              :isClosed="isClosed"
            />
          </ClientOnly>
        </div>
      </div>
      <div class="CMPT-dialogBox_inputArea">
        <el-button v-if="scrollBtn" class="scrollBtn" @click="clickScrollBtn()">
          ▶
        </el-button>

        <div class="inputArea">
          <el-button class="icon" style="display: none">
            <img src="~/public/icon/explain_icon.svg" alt="" />
          </el-button>
          <el-input
            ref="textareaRef"
            v-model="input"
            :autosize="{ minRows: 1, maxRows: 8 }"
            type="textarea"
            resize="none"
            :placeholder="'Send a message'"
            @keydown="handleShiftEnter"
            @keydown.enter.prevent
            @focus="handleFocus"
            class="textareaElement"
          />
          <el-button
            v-if="!monitorPause"
            class="icon"
            @click="pushMessage(input)"
          >
            <img src="~/public/icon/sendOut.svg" alt="" />
          </el-button>
          <el-button v-else class="icon" @click="pauseMessage()">
            <img src="~/public/icon/pause-circle.svg" alt="" />
          </el-button>
        </div>
      </div>
      <div class="CMPT-dialogBox--annotation">
        <span> YGpilot 可能會提供不準確的資訊。請查核重要資訊。 </span>
        <span class="usage-limit" :class="{ reached: isDailyLimitReached }"
          >今日用量：{{ dailyUsage }} / {{ dailyLimit }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { v4 as uuidv4 } from 'uuid'
import { ElLoading } from 'element-plus'

const emit = defineEmits(['get-guidelines-list'])
const props = defineProps({
  taskContentClick: {
    type: Array,
    required: false,
  },
})

const questionDialog = ref<any>([
  {
    type: 0,
    content: '您好請問有什麼能夠協助您',
  },
])
const manualReload = ref(false)
const isThinking = ref(false)
const isFocused = ref(true)
const input = ref('')
const textareaRef = ref<HTMLTextAreaElement | null>(null)
const dialogBoxElement = ref<HTMLElement | null>(null)
const scrollBtn = ref(false)
const monitorPause = ref(false)
const isLoading = ref(false)
const isClosed = ref(true)
const pauseScroll = ref(false)
const flowStatus = ref('')
const uuid = ref()
const socket = ref<any>(null)
const selectedVersion = ref('ygp')
const dailyUsage = ref(0)
const dailyLimit = ref(0)
const isDailyLimitReached = computed(() => {
  if (dailyUsage.value === 0 && dailyLimit.value === 0) {
    return false
  }
  return dailyUsage.value >= dailyLimit.value
})
let lastScrollTop = 0
const config = useRuntimeConfig()

// 會話摘要提示詞
const createSnapshot = async () => {
  if (uuid.value) {
    const loadingInstance = ElLoading.service({
      lock: true,
      text: '正在生成提示詞...',
      background: 'rgba(0, 0, 0, 0.7)',
    })
    try {
      const obj = {
        user_id: 1,
        session_id: uuid.value,
      }
      const res = await frontendApi().snapshot_create(obj)

      emit('get-guidelines-list')
    } catch {
    } finally {
      loadingInstance.close()
    }
  }
}

// 使用者輸入訊息(推送)
const pushMessage = async (message: string) => {
  if (isDailyLimitReached.value) {
    alert('今日用量已達上限！')
    return
  }
  if (!message || message.trim().length === 0) {
    return
  }
  const messageObj = {
    type: 1,
    content: message,
  }
  questionDialog.value.push(messageObj)
  isLoading.value = true
  const resObj = {
    type: 0,
    content: '',
  }
  questionDialog.value.push(resObj)
  isFocused.value = false
  isThinking.value = true
  input.value = ''
  nextTick(() => {
    scrollBottom()
  })
  const key = await importKey()
  const sessionId = uuid.value
  const timestamp = Date.now()
  const dataObject: any = {
    sessionId,
    timestamp,
    selectedVersion: selectedVersion.value,
  }
  // === 添加Task === //
  const tasksList = props.taskContentClick || []
  if (tasksList.length > 0) {
    const item: any = tasksList[0] || {}
    dataObject.tasks = {
      topic: item.topic,
      guidelines: item.guidelines,
    }
  }
  pauseScroll.value = false
  // ==> 送出
  const encryptedData = await encryptData(key, dataObject)
  const wsUrl = config.public.wsUrl
  try {
    socket.value = new WebSocket(`${wsUrl}/${encryptedData}`)
    if (socket.value) {
      socket.value.onopen = async () => {
        isClosed.value = false
        const question = await encryptData(key, message)

        const obj = {
          question,
        }
        if (socket.value.readyState === WebSocket.OPEN) {
          socket.value.send(JSON.stringify(obj))
        } else {
          alert('網路狀況異常')
          location.reload()
          console.error('WebSocket is not open, cannot send message.')
        }
        nextTick(() => {
          scrollBottom()
        })
        socket.value.onmessage = async function (event: any) {
          const data = JSON.parse(event.data)
          if (data.status) {
            flowStatus.value = data.status
          }
          if (data.answer) {
            isLoading.value = false
            const decryptedAnswer = await decryptData(data.answer, key)
            questionDialog.value[questionDialog.value.length - 1].content +=
              decryptedAnswer
            nextTick(() => {
              scrollBottom()
            })
            isThinking.value = false
          }
          // if (data.suggested_questions?.length > 0) {
          // 	showSuggestedQuestions(data.suggested_questions);
          // 	nextTick(() => {
          // 		scrollBottom();
          // 	});
          // }
        }
        socket.value.onclose = async function () {
          if (
            questionDialog.value[questionDialog.value.length - 1].content
              .length == 0
          ) {
            if (!manualReload.value) {
              closeWebSocket(true)
              return
            }
          }
          initChatRoom()
          await fetchDailyRateInfo()
        }
      }
      socket.value.onerror = function (event: any) {
        closeWebSocket(true, '連線失敗：未授權的來源')
      }
    }
  } catch (e) {
    isClosed.value = true
    closeWebSocket(true)
  } finally {
  }
}

// 初始化聊天室
const initChatRoom = () => {
  isClosed.value = true
  isThinking.value = false
  pauseScroll.value = false
  flowStatus.value = ''
  manualReload.value = false
}

const closeWebSocket = (
  hasError: boolean = false,
  errorMsg: string = '發生意外錯誤，請重試',
) => {
  if (socket.value) {
    socket.value.close()
  }
  if (hasError) {
    alert(errorMsg)
  }
  questionDialog.value.pop()
  initChatRoom()
  nextTick(() => {
    if (textareaRef.value) {
      textareaRef.value.focus()
    }
  })
}

const importKey = async () => {
  // 確認密鑰長度是否符合要求（16、24 或 32 字節）
  const stringKey: any = config.public.ENCODED_KEY
  if (![16, 24, 32].includes(stringKey.length)) {
    throw new Error('Invalid key length. Must be 16, 24, or 32 characters.')
  }
  const rawKey = new TextEncoder().encode(stringKey)
  return await window.crypto.subtle.importKey(
    'raw',
    rawKey,
    {
      name: 'AES-CBC',
    },
    false,
    ['encrypt', 'decrypt'],
  )
}

const encryptData = async (key: any, data: any) => {
  const jsonData = typeof data === 'object' ? JSON.stringify(data) : data
  const iv = window.crypto.getRandomValues(new Uint8Array(16))
  const encoder = new TextEncoder()
  const encodedData = encoder.encode(jsonData)

  // 執行加密
  const encryptedData = await window.crypto.subtle.encrypt(
    {
      name: 'AES-CBC',
      iv: iv,
    },
    key,
    encodedData,
  )

  // 將 IV 和加密後的密文組合起來（這裡用 Uint8Array）
  const ivAndCiphertext = new Uint8Array(iv.length + encryptedData.byteLength)
  ivAndCiphertext.set(iv)
  ivAndCiphertext.set(new Uint8Array(encryptedData), iv.length)

  // 將結果轉為 Base64 字符串（URL 安全格式）
  return btoa(String.fromCharCode(...ivAndCiphertext))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

const decryptData = async (base64Data: any, key: any) => {
  const encryptedData = Uint8Array.from(
    atob(base64Data.replace(/-/g, '+').replace(/_/g, '/')),
    (c) => c.charCodeAt(0),
  )

  const iv = encryptedData.slice(0, 16)
  const ciphertext = encryptedData.slice(16)

  const decrypted = await window.crypto.subtle.decrypt(
    {
      name: 'AES-CBC',
      iv: iv,
    },
    key,
    ciphertext,
  )

  const decoder = new TextDecoder()
  const decryptedText = decoder.decode(decrypted)
  function decodeUnicodeString(unicodeStr: any) {
    return unicodeStr.replace(/\\u([\dA-F]{4})/gi, (match: any, group: any) =>
      String.fromCharCode(parseInt(group, 16)),
    )
  }
  // 解析 Unicode 字符串
  return JSON.parse(decodeUnicodeString(decryptedText))
}

const showSuggestedQuestions = (suggestedQuestions: any) => {
  const messageElements = document.querySelectorAll(
    '.text-primary.markdown-body.animation',
  )
  const lastMessageElement = messageElements[messageElements.length - 1]

  if (lastMessageElement) {
    // 創建按鈕區域
    const suggestionBox = document.createElement('div')
    suggestionBox.classList.add('suggestion-box')
    suggestionBox.innerHTML = '您可能還想問： <br /><br />'

    // 為每個推薦問題創建按鈕
    suggestedQuestions.forEach((question: any) => {
      const questionButton = document.createElement('button')
      questionButton.classList.add(
        'el-button',
        'el-button--primary',
        'is-plain',
      )
      questionButton.textContent = question
      questionButton.onclick = () => pushMessage(question)
      suggestionBox.appendChild(questionButton)
    })
    lastMessageElement.appendChild(suggestionBox)
  }
}

// 暫停訊息
const pauseMessage = () => {
  questionDialog.value.forEach(function (item: any) {
    if (item.type === 0 && item.loading) {
      item.content = ''
      delete item.loading
    }
  })
  monitorPause.value = false
}
const clickScrollBtn = () => {
  pauseScroll.value = false
  scrollBottom()
}
// 滾到底部
const scrollBottom = () => {
  if (dialogBoxElement.value && !pauseScroll.value) {
    dialogBoxElement.value.scrollTo({
      top: dialogBoxElement.value.scrollHeight,
      behavior: 'smooth', // 平滑滚动
    })
  }
}
const handleScroll = (event: any) => {
  const element = event.target
  const currentScrollTop = event.target.scrollTop
  // 距離底部的距離：
  const bottomVal =
    element.scrollHeight - (element.scrollTop + element.clientHeight)
  // 向上滾動
  if (currentScrollTop < lastScrollTop && bottomVal !== 0) {
    scrollBtn.value = true
    pauseScroll.value = true
  } else if (bottomVal === 0) {
    scrollBtn.value = false
  }
  lastScrollTop = currentScrollTop
}
const handleShiftEnter = (event: any) => {
  if (
    !event.shiftKey &&
    event.keyCode == 13 &&
    input.value !== '' &&
    !monitorPause.value
  ) {
    pushMessage(input.value)
  } else if (
    (event.shiftKey && event.keyCode == 13) ||
    (!event.shiftKey && event.keyCode == 13)
  ) {
    const textareaElement = document.querySelectorAll(
      '.textareaElement .el-textarea__inner',
    )[0]
    input.value += '\n'
    nextTick(() => {
      textareaElement.scrollTo({
        top: textareaElement.scrollHeight,
      })
    })
  }
}
const handleFocus = () => {
  isFocused.value = true
}

const fetchDailyRateInfo = async () => {
  const [usageRes, limitRes] = await Promise.all([
    frontendApi().fetchDailyUsage(),
    frontendApi().fetchDailyLimit(),
  ])
  dailyUsage.value = usageRes.usage
  dailyLimit.value = limitRes.limit
}

// watch(props.taskContentClick, (newValue) => {
//   console.log("newValue", newValue);
// }, {immediate: true});

onMounted(async () => {
  uuid.value = uuidv4()
  await fetchDailyRateInfo()
  nextTick(() => {
    if (textareaRef.value) {
      textareaRef.value.focus()
    }
  })
  // dialogBoxElement.value?.addEventListener('scroll', pauseScroll)
})
</script>

<style lang="scss">
@property --a {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

/* Keyframes for the rotating animation */
@keyframes dialogBoxRotating {
  0% {
    --a: 0deg;
  }

  100% {
    --a: 360deg;
  }
}

.CMPT-dialogBox {
  width: 100%;
  height: 100%;
  padding: 5px;
  border-radius: 16px;
  background: #fcfcfc;
  overflow: hidden;
  position: relative;
  &.thinking,
  &.focused {
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: repeating-conic-gradient(
        from var(--a),
        rgb(249, 42, 42),
        #ff0,
        #0ff,
        #f0f,
        rgb(52, 142, 206)
      );
      animation: dialogBoxRotating 4s linear infinite;
    }
  }
  &.focused {
    &::before {
      background: repeating-conic-gradient(
        from var(--a),
        #3ade58,
        #3ade58,
        #24ab3c
      );
      animation: dialogBoxRotating 4s linear infinite;
    }
  }
  &_outerLayer {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 16px;
    background: #fcfcfc;
    position: relative;
    z-index: 1;
    padding: 0 5px;
    @include flex(center, flex-start, column);
    &--tool {
      width: 100%;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      background: #fcfcfc;
      position: relative;

      .model-select {
        min-width: 100px;
        width: auto;
        margin-right: auto;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        .el-select__wrapper {
          background-color: #ffffff;
          border: 1px solid #dcdfe6;
          border-radius: 8px;
          padding: 8px 12px;
          box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.1);
          transition: all 0.2s ease-in-out;

          &:hover {
            border-color: #b3b3b3;
          }

          .el-select__selection {
            .el-select__selected-item {
              font-size: 14px;
              font-weight: 600;
              color: #333333;
            }
          }

          .el-select__suffix {
            .el-select__caret {
              color: #666666;
            }
          }
        }
      }

      .custom-select-dropdown {
        background-color: #ffffff;
        border: 1px solid #e0e0e0;
        box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);

        .el-select-dropdown__item {
          color: #333;
          font-size: 14px;
          padding: 10px 16px;

          &:hover {
            background-color: #f5f5f5;
          }

          &.selected {
            background-color: #e6f0ff;
            font-weight: 600;
            color: #007aff;
          }
        }
      }
      .el-button {
        width: 24px;
        height: 24px;
        padding: 0;
        border: 0;
        border-radius: 50%;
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
  }
  & * {
    z-index: 3;
  }
  &_element {
    width: 100%;
    flex: 1 1 0%;
    overflow: auto;
    position: relative;
    &::-webkit-scrollbar {
      width: 5px;
      height: 5px;
      z-index: 10;
      background: transparent;
    }
    &::-webkit-scrollbar-thumb {
      background: #c5c5c5af;
      border-radius: 8px;
    }
    &--body {
      max-width: 769px;
      margin: 0 auto;
    }
  }
  .el-button.scrollBtn {
    width: 30px;
    height: 30px;
    min-height: 30px;
    position: absolute;
    left: 50%;
    top: -30px;
    border-radius: 50%;
    transform: translate(0%, -50%);
    background-color: #f7f7f5;
    border: 1px solid rgba(0, 0, 0, 0.1);
    span {
      display: flex;
      align-items: center;
      transform: rotate(90deg);
      color: #2f2f2f;
    }
  }
  &_inputArea {
    width: 100%;
    max-width: 769px;
    margin: 0 auto;
    text-align: center;
    position: relative;
    margin-top: 10px;
    @include flex(center, space-between, column);
    .inputArea {
      width: 100%;
      @include flex(flex-end);
      border-radius: 30px;
      padding: 6px 16px;
      background: #f7f7f5;
      .el-textarea {
        margin: 0 6px;
        min-height: 36px;
        @include flex(center);
        &__inner {
          padding: 8px 0;
          box-shadow: none;
          background: transparent;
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
      }
      .el-button {
        min-height: 36px;
        flex-shrink: 0;
      }
    }
  }
  &--annotation {
    width: 100%;
    max-width: 769px;
    font-size: 12px;
    color: #999;
    margin: 10px 0;
    padding-inline: 10px;
    display: flex;
    justify-content: space-between;
    .usage-limit.reached {
      color: red;
    }
  }
  // iconButton
  .el-button.icon {
    width: 26px;
    height: 26px;
    display: block;
    padding: 0;
    border: 0;
    flex-shrink: 0;
    background-color: transparent;
    img {
      margin: 0;
      max-width: 100%;
      max-height: 100%;
    }
    &:hover {
      background-color: transparent;
    }
  }
}
@keyframes border-flicker {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}
</style>
