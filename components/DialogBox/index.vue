<template>
	<div class="CMPT-dialogBox">
		<div class="CMPT-dialogBox_element">
			<div class="CMPT-dialogBox_element--body">
				<!-- <DialogBoxUserDialog :userQuestion="userQuestion" /> -->
				<DialogBoxQuestionDialog :questionDialog="questionDialog" />
			</div>
		</div>
		<div class="CMPT-dialogBox_inputArea">
			<div class="inputArea">
				<el-button class="icon">
					<img src="~/public/icon/explain_icon.svg" alt="" />
				</el-button>
				<el-input
					v-model="input"
					:autosize="{ minRows: 1, maxRows: 8 }"
					type="textarea"
					resize="none"
					:placeholder="$t('sendMessageTo') + 'YG_Pilot'"
				/>
				<el-button class="icon" @click="pushMessage(input)">
					<img src="~/public/icon/sendOut.svg" alt="" />
				</el-button>
			</div>
			<span class="text">YGpilot 可能會提供不準確的資訊。請查核重要資訊。</span>
		</div>
	</div>
</template>

<script setup>
const { questionDialog } = dialogBox();
const input = ref("");

// 使用者輸入訊息(推送)
const pushMessage = message => {
	const msg = message.replace(/\n/g, "<br>");
	const messageObj = {
		type: 1,
		content: msg
	};
	questionDialog.value.push(messageObj);
	input.value = "";
};
</script>

<style lang="scss">
.CMPT-dialogBox {
	height: 100%;
	padding: 20px;
	background: #fcfcfc;
	overflow: hidden;
	@include flex(center, flex-start, column);
	&_element {
		width: 100%;
		flex: 1 1 0%;
		overflow: auto;
		&::-webkit-scrollbar {
			width: 5px;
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
	&_inputArea {
		width: 100%;
		max-width: 769px;
		margin: 0 auto;
		text-align: center;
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
		.text {
			color: #adadad;
			margin-top: 6px;
		}
	}
}
</style>