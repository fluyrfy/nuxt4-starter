<template>
	<div class="dialogBox_questionDialog">
		<div v-for="(item, index) in questionMsg" :key="index" class="questionDialog">
			<div v-if="item.type === 0" class="questionDialog_logo">
				<img v-if="index === questionMsg.length - 1 && isLoading" src="/public/logoGIF/loading.gif" alt="" />
				<img v-else src="/logo.gif" alt="" />
			</div>
			<div :class="item.type === 0 ? 'questionDialog_content' : 'questionDialog_content user'">
				<div
					v-if="item.type === 0"
					class="text-primary markdown-body"
					:class="{ entering: item.loading, animation: item.type === 0 && !item.loading }"
				>
					<Markdown v-if="item.content.length > 0" :source="item.content" />

					<!-- loading effect -->
					<DialogBoxLoading v-else />
					<!-- <template v-for="(msg, index) in item.content">{{ msg }}</template> -->
				</div>
				<div v-else class="text-primary">{{ item.content }}</div>
			</div>
		</div>
	</div>
</template>

<script setup>
// import "highlight.js/styles/monokai.css";
import "github-markdown-css/github-markdown-light.css";
import Markdown from "vue3-markdown-it";
const props = defineProps({
	questionDialog: {
		type: Array,
		required: true
	},
	isLoading: {
		type: Boolean,
		default: false
	}
});

const questionMsg = ref(props.questionDialog);
</script>

<style lang="scss">
table {
	display: table !important;
	margin-inline: auto !important;
}
ul {
	list-style: disc outside none;
}

.dialogBox_questionDialog {
	max-width: 769px;
	margin: 0 auto;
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
			}
			.text-primary.entering {
				&::after {
					content: " ";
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
