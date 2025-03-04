<template>
  <div class="dialogBox_questionDialog">
    <div
      v-for="(item, index) in questionMsg"
      :key="index"
      class="questionDialog"
    >
      <div v-if="item.type === 0" class="questionDialog_logo">
        <img
          v-if="index === questionMsg.length - 1 && isLoading"
          src="/public/logoGIF/loading.gif"
          alt=""
        />
        <img
          v-else-if="index === questionMsg.length - 1 && index != 0"
          src="/public/logoGIF/opening.gif"
        />
        <img v-else src="/logo.gif" alt="" />
      </div>
      <div
        :class="
          item.type === 0
            ? 'questionDialog_content'
            : 'questionDialog_content user'
        "
      >
        <div
          v-if="item.type === 0"
          class="text-primary markdown-body"
          :class="{
            entering: item.loading,
            animation: item.type === 0 && !item.loading,
          }"
        >
          <div v-if="item.content.length == 0" class="flow-status">
            {{ flowStatus }}
          </div>
          <Markdown
            v-if="item.content.length > 0"
            :source="item.content"
            :html="true"
          />

          <DialogBoxLoading v-else />
        </div>
        <div v-else class="text-primary">{{ item.content }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import 'github-markdown-css/github-markdown-light.css'
import Markdown from 'vue3-markdown-it'
import tippy from 'tippy.js'
const props = defineProps({
  questionDialog: {
    type: Array,
    required: true,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  isClosed: {
    type: Boolean,
    default: false,
  },
  flowStatus: {
    type: String,
    default: '',
  },
})

const questionMsg = ref<any>(props.questionDialog)

watch(
  () => [props.questionDialog, props.isClosed],
  async ([newDialog, newClosed], [oldDialog, oldClosed]) => {
    if (newClosed) {
      await nextTick()
      scanNewMessageForTable()
    }
  },
  { deep: true },
)

function scanNewMessageForTable() {
  const container = document.querySelector('.dialogBox_questionDialog')
  if (!container) return

  const markdownBodies = container.querySelectorAll('.markdown-body')
  if (!markdownBodies.length) return
  const lastBody = markdownBodies[markdownBodies.length - 1] as HTMLElement

  const tables = lastBody.querySelectorAll('table')
  tables.forEach((table, idx) => {
    if (table.parentElement?.classList.contains('table-wrapper')) {
      return
    }

    // 創建工具欄
    const toolbar = document.createElement('div')
    toolbar.className = 'table-toolbar'

    // 加入標題
    const title = document.createElement('span')
    const titleText = `Table ${idx + 1}`
    title.className = 'table-title'
    title.textContent = titleText

    // 建立按鈕
    const button = document.createElement('button')
    button.title = '下載 CSV'
    button.innerHTML = '<i class="bx bx-download"></i>'
    button.className = 'download-csv-btn'
    button.addEventListener('click', () => {
      const fileName = resolveTableFileName(table)
      exportTableToCSV(table as HTMLTableElement, fileName)
    })

    // 工具欄添加內容
    toolbar.appendChild(title)
    toolbar.appendChild(button)

    // 創建 table-wrapper 包裹 table 和 toolbar
    const wrapper = document.createElement('div')
    wrapper.className = 'table-wrapper'

    table.parentNode?.insertBefore(wrapper, table)
    wrapper.appendChild(toolbar)
    wrapper.appendChild(table)
  })
}

function exportTableToCSV(table: HTMLTableElement, filename = 'table.csv') {
  const rows = table.querySelectorAll('tr')
  const csvData: string[] = []

  rows.forEach((row) => {
    const cols = row.querySelectorAll('th, td')
    const rowArray: string[] = []
    cols.forEach((col) => {
      rowArray.push(col.textContent?.replace(/\r?\n|\r/g, '') ?? '')
    })
    csvData.push(rowArray.join(','))
  })

  const csvContent = 'data:text/csv;charset=utf-8,' + csvData.join('\n')
  const encodedUri = encodeURI(csvContent)
  const link = document.createElement('a')
  link.setAttribute('href', encodedUri)
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

function resolveTableFileName(tableEl: Element): string {
  let headingText = findClosestHeadingText(tableEl)

  if (!headingText) {
    headingText = Date.now().toString()
  }

  headingText = headingText.replace(/[\\/:*?"<>|]+/g, '_') // 針
  return headingText + '.csv'
}

function findClosestHeadingText(tableEl: Element): string {
  let currentEl: Element | null = tableEl.parentElement
  while (currentEl) {
    const prevSiblings = Array.from(currentEl.parentElement?.children || [])
    const wrapperIndex = prevSiblings.indexOf(currentEl)

    for (let i = wrapperIndex - 1; i >= 0; i--) {
      const sib = prevSiblings[i]
      if (sib.matches('h1, h2, h3, h4, h5, h6')) {
        return sib.textContent?.trim() ?? ''
      }
    }
    currentEl = currentEl.parentElement
  }

  return ''
}
</script>

<style lang="scss">
// flex
@mixin flex($align: center, $justify: center, $direction: row) {
  display: flex;
  align-items: $align;
  justify-content: $justify;
  flex-direction: $direction;
}

.dialogBox_questionDialog {
  max-width: 769px;
  margin: 0 auto;
  table {
    display: table !important;
    margin-inline: auto !important;
  }
  ul {
    list-style: disc outside none;
  }
  .table-wrapper {
    width: fit-content;
    position: relative;
    border-radius: 8px 8px 0 0;
    background: #fff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin-inline: auto !important;
  }

  /* 工具欄 */
  .table-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 12px;
    background: #f4f4f4;
    border-radius: 8px 8px 0 0;
    border: 1px solid #ddd;
    border-bottom: 0;
  }

  /* 表格標題 */
  .table-title {
    font-size: 14px;
    font-weight: bold;
    color: #333;
  }

  .download-csv-btn {
    right: 6px;
    top: 4px;
    padding: 2px 4px;
    font-size: 16px;
    border-radius: 4px;
    transition: all 0.2s ease-in-out;
    border: none;
    background-color: transparent;
    &:hover {
      cursor: pointer;
    }
  }

  .questionDialog {
    padding: 18px 0;
    @include flex(flex-start, flex-start);
    &_logo {
      width: 40px;
      height: 40px;
      flex-shrink: 0;
      margin-right: 8px;
      img {
        max-width: 100%;
        max-height: 100%;
        display: block;
      }
    }
    &_content {
      width: 100%;
      .text-primary {
        width: 100%;
        min-height: 40px;
        font-size: 14px;
        padding: 10px;
        color: #2f2f2f;
        text-align: justify;
        line-height: 1.5;
        overflow-wrap: break-word;
        white-space: pre-wrap;
        background-color: transparent;
        position: relative;
        .flow-status {
          position: absolute;
          left: 0;
          bottom: 100%;
          padding-left: 10px;
          // background: linear-gradient(90deg, #000, #aaa, #000);
          background: linear-gradient(90deg, #777, #ccc, #777);
          // background: linear-gradient(90deg, #f9f9f9, #ffffff, #f9f9f9);
          background-size: 200%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradient-animation 2s infinite;
        }
        @keyframes gradient-animation {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
      }
      .text-primary.entering {
        &::after {
          content: ' ';
          border-left: 1px solid #2f2f2f;
          animation: blink 1s steps(23) infinite;
        }
        @keyframes blink {
          from {
            border-left: solid 1px #2f2f2f;
          }
          to {
            border-left: 0;
          }
        }
      }
      .text-primary.animation {
        animation: fadeIn 0.6s ease forwards;
        opacity: 0;
        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
      }
      p,
      span {
        line-height: 1.5;
      }
    }

    &_content.user {
      @include flex(center, flex-end);
      .text-primary {
        width: auto;
        max-width: 550px;
        border-radius: 7px;
        background: #f7f7f5;
      }
    }
  }
}
</style>
