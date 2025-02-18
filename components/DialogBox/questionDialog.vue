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
const props = defineProps({
  questionDialog: {
    type: Array,
    required: true,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  flowStatus: {
    type: String,
    default: '',
  },
})

const questionMsg = ref<any>(props.questionDialog)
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
