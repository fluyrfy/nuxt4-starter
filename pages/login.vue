<template>
	<div class="login">
		<div class="login_img" />
		<div class="login_element">
			<div class="login_element--content">
				<div class="logo">
					<img src="/img/loginLogo.png" alt="YGPilot" />
				</div>
				<h1 class="title">{{ $t("welcomeTo") }} YGPilot</h1>
				<el-form
					ref="ruleFormRef"
					:hide-required-asterisk="true"
					:model="ruleForm"
					:rules="rules"
					:show-message="false"
					class="login_element--form"
				>
					<el-form-item :label="$t('email')" prop="email">
						<p v-if="showPassword" class="binding">{{ ruleForm.email }}</p>
						<template v-else>
							<el-input v-model="ruleForm.email" />
							<span class="remind">{{ $t("emailRegisterAccount") }}</span>
						</template>
					</el-form-item>
					<el-form-item v-if="showPassword" :label="$t('password')" prop="password">
						<el-input v-model="ruleForm.password" show-password type="password" />
					</el-form-item>

					<div class="termsText">
						{{ $t("iAgree") }}
						<span class="termsText-span">{{ $t("customerAgreementContent") }}</span>
						{{ $t("andConfirm") }}
						<span class="termsText-span">{{ $t("privacyPolicy") }}</span>
					</div>

					<el-button class="formBtn" @click="nextStep(ruleFormRef)">
						{{ showPassword ? $t("logIn") : $t("nextStep") }}
					</el-button>
				</el-form>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from "element-plus";
definePageMeta({
	layout: "login"
});

const ruleFormRef = ref<FormInstance>();
const ruleForm = ref<any>({
	email: ""
});
const showPassword = ref<any>(false);
const rules = reactive<FormRules<any>>({
	email: [
		{ required: true, trigger: "blur" },
		{ type: "email", trigger: "blur" }
	],
	password: [{ required: true, trigger: "blur" }]
});

const nextStep = async (formEl: FormInstance | undefined) => {
	if (!formEl) return;
	const valid = await formEl.validate().catch(() => false);
	if (showPassword.value) {
		console.log(valid ? "login" : "login Error");
	} else {
		showPassword.value = valid;
	}
};
</script>

<style lang="scss">
.login {
	width: 100%;
	height: calc(var(--vh, 1vh) * 100);
	overflow: hidden;
	@include flex;
	box-sizing: border-box;
	*,
	*::before,
	*::after {
		box-sizing: inherit;
	}
	&_img {
		width: 40%;
		height: 100%;
		background-image: url("/img/loginBg.svg");
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
	}
	&_element {
		width: 60%;
		height: 100%;
		@include flex;
		&--content {
			width: 100%;
			max-width: 480px;
			padding: 26px;
			.logo {
				width: 100%;
				img {
					width: 100%;
					display: block;
				}
			}
			.title {
				font-size: 32px;
				font-weight: 700;
				color: #002966;
				text-align: center;
			}
		}
		&--form {
			margin: 20px 0;
			.termsText {
				font-size: 14px;
				color: #999;
				text-decoration: underline;
				cursor: default;
				.termsText-span {
					font-size: 14px;
					color: #1b6fee;
					text-decoration: underline;
				}
			}
			.el-form-item {
				@include flex(flex-start, flex-start, column);
				margin-bottom: 10px;
				&__label {
					font-size: 14px;
					color: #7e7e7e;
				}
				&__content {
					width: 100%;
				}
				.binding {
					font-size: 14px;
					color: #002966;
				}
				.remind {
					font-size: 14px;
					color: #999;
					margin-top: 5px;
				}
				.el-input__wrapper {
					height: 46px;
					line-height: 46px;
					border-radius: 6px;
					padding: 0 8px;
					font-size: 16px;
					color: #999;
					background: #f7f7f5;
					box-shadow: none;
					box-shadow: 0 0 0 1px #d1d1d1;
					&.is-focus,
					&:hover {
						box-shadow: 0 0 0 1px #d1d1d1;
					}
				}
			}
			.el-form-item.is-error {
				.el-input__wrapper {
					box-shadow: 0 0 0 1px #f56c6c;
					&.is-focus,
					&:hover {
						box-shadow: 0 0 0 1px #f56c6c;
					}
				}
			}
			.formBtn {
				width: 100%;
				height: 30px;
				border-radius: 4px;
				margin-top: 20px;
				background: linear-gradient(180deg, #7098ff 0%, #1b6fee 45%);
				span {
					font-size: 14px;
					color: #fff;
				}
			}
		}
	}
}
</style>
