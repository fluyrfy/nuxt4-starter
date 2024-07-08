<template>
	<div class="CMPT-dialogBox">
		<div class="CMPT-dialogBox_element">
			<div class="CMPT-dialogBox_element--body">
				<p>dialogBox_element--body</p>
			</div>
		</div>
		<div class="CMPT-dialogBox_inputArea">
			<div class="inputArea">
				<el-button class="icon">
					<img src="~/public/icon/explain_icon.svg" alt="" />
				</el-button>
				<el-input v-model="input" :placeholder="$t('sendMessageTo') + 'YG_Pilot'" />
				<el-button class="icon">
					<img src="~/public/icon/sendOut.svg" alt="" />
				</el-button>
			</div>
			<span class="text">YGpilot 可能會提供不準確的資訊。請查核重要資訊。</span>
		</div>
	</div>
</template>

<script setup>
const input = ref("");
</script>

<style lang="scss">
.CMPT-dialogBox {
	height: 100%;
	padding: 20px;
	background: #fcfcfc;
	&_element {
		height: calc(100% - 63px);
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
		height: 63px;
		text-align: center;
		@include flex(center, space-between, column);
		.inputArea {
			width: 100%;
			@include flex(center);
			border-radius: 30px;
			padding: 0 16px;
			background: #f7f7f5;
			.el-input {
				margin: 0 6px;
				&__inner {
					height: 36px;
					line-height: 36px;
					border: 1px solid transparent;
				}
				&__wrapper {
					border-radius: 0;
					padding: 0;
					background: transparent;
				}
			}
			.el-input__wrapper {
				box-shadow: none;
			}
			.el-button {
				flex-shrink: 0;
			}
		}
		.text {
			color: #adadad;
		}
	}
}
</style>