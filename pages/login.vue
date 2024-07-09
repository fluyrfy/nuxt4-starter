<template>
	<div class="loginPage">
		<div class="loginPage_element">
			<div class="loginPage_body">
				<div class="logoIcon">
					<img src="~/public/logoGIF/logo02.gif" alt="" />
				</div>
				<div class="loginForm">
					<h1>welcome</h1>
					<el-form ref="loginForm" :model="form">
						<el-form-item :label="$t('username')" prop="username">
							<el-input v-model="form.username" :placeholder="$t('username')" />
						</el-form-item>
					</el-form>
					<el-button link class="blue">
						<p>{{ $t("logIn") }}</p>
					</el-button>
					<div class="orBoder">
						<hr />
						<span>or</span>
						<hr />
					</div>
					<el-button link class="greyBorder">
						<img src="~/public/icon/Google Icon.svg" alt="" />
						<p>Login with Google</p>
					</el-button>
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
		.logoIcon {
			width: 80px;
			height: 80px;
			display: block;
			margin-bottom: 22px;
			img {
				width: 100%;
				height: 100%;
			}
		}
	}
	.loginForm {
		width: 100%;
		max-width: 480px;
		border-radius: 32px;
		padding: 26px;
		background-color: $bg-FCFCFC;
		cursor: default;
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
				margin-bottom: 8px;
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
		.el-button.blue {
			min-height: 54px;
			border-radius: 8px;
			box-sizing: border-box;
			background-color: #1b6fee;
			span {
				color: $bg-F7F7F5;
			}
		}
		.el-button.greyBorder {
			min-height: 54px;
			border-radius: 8px;
			box-sizing: border-box;
			border: 1px solid #bcbcbc;
			background-color: #f3f5f7;
			span {
				color: #b8b8b8;
			}
		}
		.orBoder {
			min-height: 24px;
			display: flex;
			margin: 0 0 16px 0;
			@include flex(center, center, row);
			hr {
				width: 100%;
				height: 1px;
				margin: 0;
				border: 0;
				background-color: #4b5563;
			}
			span {
				font-size: 12px;
				color: #d4d4d8;
				margin: 0 24px;
			}
		}
	}
}
</style>
