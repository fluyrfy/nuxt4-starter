<template>
	<div class="loginPage">
		<div class="loginPage_element">
			<div class="loginPage_body">
				<div class="logoIcon">
					<img src="/public/YG_Pilot.svg" alt="" />
				</div>
				<div class="loginForm">
					<h1>welcome</h1>
					<el-form ref="loginForm" :model="form">
						<el-form-item :label="$t('username')" prop="username">
							<el-input v-model="form.username" :placeholder="$t('username')" />
						</el-form-item>
					</el-form>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
definePageMeta({
	layout: "login"
});

const form = ref({
	username: ""
});
</script>

<style lang="scss">
.loginPage {
	box-sizing: border-box;
	height: calc(var(--vh, 1vh) * 100);
	padding: 10px 10px 0 10px;
	overflow: hidden;
	*,
	*::before,
	*::after {
		box-sizing: inherit;
	}

	&_element {
		height: 100%;
		border-radius: 10px 10px 0 0;
		background-color: $bg-EFF4F6;
	}
	&_body {
		height: 100%;
		display: flex;
		@include flex(center, center, column);
	}
	.loginForm {
		width: 100%;
		max-width: 480px;
		border-radius: 32px;
		padding: 26px;
		background-color: $bg-FCFCFC;
		h1 {
			font-family: $playfair;
			font-weight: 900;
			line-height: 130%;
			line-height: normal;
			text-align: center;
			color: $color2F2F2F;
		}
		.el-form {
			margin-top: 16px;
			.el-form-item {
				@include flex(start, center, column);
				&__label {
					height: auto;
					font-size: $p;
					line-height: 160%;
					color: $color939393;
				}
				&__content {
					width: 100%;
				}
				.el-input__wrapper {
					padding: 0 20px;
					border-radius: 8px;
					border-color: $bg-BCBCBC;
					background-color: $bg-F7F7F5;
				}
				.el-input__wrapper.is-focus {
					border-color: #1b6fee;
				}
				.el-input__inner {
					height: 54px;
					line-height: 54px;
				}
			}
		}
	}
}
</style>
