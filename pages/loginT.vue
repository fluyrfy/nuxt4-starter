<template>
	<div class="loginPage">
		<div class="loginPage_element">
			<div class="loginPage_body">
				<div class="logoIcon">
					<img src="~/public/logoGIF/logo02.gif" alt="" />
				</div>
				<div class="loginForm">
					<div class="loginForm_bg" :class="{ animated: isAnimating }" />
					<div class="loginForm_body" :class="{ animated: isAnimating }">
						<h1>welcome</h1>
						<el-form ref="loginForm" :model="form" :rules="rules" hide-required-asterisk :show-message="false" @submit.prevent>
							<el-form-item :label="$t('username')" prop="username">
								<el-input v-model="form.username" :placeholder="$t('username')" @keyup.enter="loginMethod(loginForm)" />
							</el-form-item>
							<el-form-item v-if="loginType == 1" :label="$t('password')" prop="password">
								<el-input id="pass-input" v-model="form.password" :placeholder="$t('password')" show-password type="password" />
							</el-form-item>
						</el-form>
						<el-button
							v-if="loginType == 0 || loginType == 5 || loginType == 1"
							v-loading="subLoading"
							link
							class="blue"
							:disabled="subLoading"
							@click="onSubmit(loginForm)"
						>
							<p>{{ loginBtnText }}</p>
						</el-button>
						<el-button v-else v-loading="subLoading" link class="blue" :disabled="subLoading" @click="loginMethod(loginForm)">
							<p>{{ loginBtnText }}</p>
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
	</div>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from "element-plus";
const Cookies = useCookie<{ email: string; token: string; nickname: string }>("user");
const { t } = useI18n();
const { check_account_exist_and_type, account_login, startWebAuthnRegistration, finishWebAuthnLogin, authenticate } = frontendApi();
definePageMeta({
	layout: "login"
});
interface ruleForm {
	username: string;
	password: string;
}

const form = reactive<ruleForm>({
	username: "",
	password: ""
});
const subLoading: Ref<boolean> = ref(false);
const loginBtnText: Ref<string> = ref(t("nextStep"));
const isAnimating: Ref<boolean> = ref(false);
const loginType: Ref<number | null> = ref(null);
const loginForm = ref<FormInstance>();

// 定义接口来描述 res 的结构
interface ApiResponse {
	code: number;
	[key: string]: any;
}

interface Credential {
	id: string;
	rawId: ArrayBuffer;
	type: string;
	response: AuthenticatorAssertionResponse | AuthenticatorAttestationResponse;
	getClientExtensionResults: () => object;
}

const rules = reactive<FormRules<ruleForm>>({
	username: [{ required: true, trigger: "blur" }],
	password: [{ required: true, trigger: "blur" }]
});

// 登入方式
const loginMethod = async (formEl: FormInstance | undefined) => {
	if (!formEl) return;
	await formEl.validate(async (valid, fields) => {
		if (valid) {
			const obj = {
				username: form.username
			};
			subLoading.value = true;
			try {
				const res: unknown = await check_account_exist_and_type(obj);
				if ((res as ApiResponse).code === 200) {
					loginType.value = (res as ApiResponse).data.type;
					switch (loginType.value) {
						case 1: // 一般登入
							loginBtnText.value = t("logIn");
							break;
						case 5: // 免密碼登入
							loginBtnText.value = t("webauthnLogin");
							break;
						case 0: // 免密碼註冊
							loginBtnText.value = t("webauthnRegister");
							break;
						default:
							loginBtnText.value = t("nextStep");
							break;
					}
					nextTick(() => {
						const inputElement = document.querySelector<HTMLInputElement>("#pass-input");
						if (inputElement) {
							inputElement.focus();
						}
					});
					subLoading.value = false;
				} else {
					loginType.value = null;
					subLoading.value = false;
				}
			} catch (error) {
				loginType.value = null;
				subLoading.value = false;
			}
		}
	});
};

// 多種登入方式
const onSubmit = async (formEl: FormInstance | undefined) => {
	if (!formEl) return;
	const type = loginType.value;
	subLoading.value = true;
	if (type === 1) {
		await formEl.validate(async (valid, fields) => {
			if (valid) {
				const obj = {
					username: form.username,
					password: form.password
				};
				const res: unknown = await account_login(obj);
				if ((res as ApiResponse).code === 200) {
					const cookieData = {
						email: (res as ApiResponse).data.email,
						token: (res as ApiResponse).data.token,
						nickname: (res as ApiResponse).data.nickname
					};
					Cookies.value = cookieData;
					isAnimating.value = true;
					setTimeout(() => {
						navigateTo("/");
					}, 950);
					subLoading.value = false;
				} else {
					// 登入錯誤
					console.error("登入錯誤", (res as ApiResponse).message);
					subLoading.value = false;
				}
			} else {
				subLoading.value = false;
			}
		});
		// 一般登入
	} else if (type === 5 || type === 0) {
		// 免密碼登入/免密碼註冊
		startWebAuthnProcess();
	}
	subLoading.value = false;
};

const startWebAuthnProcess = async () => {
	try {
		const { username } = form;
		const res: unknown = await startWebAuthnRegistration({
			username
		});

		let options = (res as ApiResponse).data;

		if (options == undefined) {
			// 确认是登录流程
			options = JSON.parse((res as ApiResponse).message);
			const publicKey = {
				...options.publicKey,
				challenge: bufferDecode(options.publicKey.challenge),
				allowCredentials: options.publicKey.allowCredentials.map((cred: any) => ({
					...cred,
					id: bufferDecode(cred.id)
				}))
			};

			if (!navigator.credentials || !navigator.credentials.get) {
				subLoading.value = false;
				throw new Error("Web Authentication API 不支持在此浏览器上运行。");
			}

			const credential: Credential = (await navigator.credentials.get({ publicKey })) as Credential;

			if (credential) {
				let userHandle: string | null = null;
				if ("userHandle" in credential.response) {
					userHandle = bufferEncode(credential.response.userHandle!);
				}

				const credentialJson = {
					id: credential.id,
					rawId: bufferEncode(credential.rawId),
					type: credential.type,
					response: {
						authenticatorData: bufferEncode((credential.response as AuthenticatorAssertionResponse).authenticatorData),
						clientDataJSON: bufferEncode(credential.response.clientDataJSON),
						signature: bufferEncode((credential.response as AuthenticatorAssertionResponse).signature),
						userHandle: userHandle // 使用条件检查后的 userHandle
					},
					clientExtensionResults: credential.getClientExtensionResults() || {}
				};

				const finishResponse: unknown = await finishWebAuthnLogin({
					username,
					credential: JSON.stringify(credentialJson)
				});

				if ((finishResponse as ApiResponse).code === 200) {
					const cookieData = {
						email: (finishResponse as ApiResponse).data.email,
						token: (finishResponse as ApiResponse).data.token,
						nickname: (finishResponse as ApiResponse).data.nickname
					};
					Cookies.value = cookieData;
					isAnimating.value = true;
					setTimeout(() => {
						navigateTo("/");
					}, 950);
					subLoading.value = false;
				} else {
					subLoading.value = false;
					console.error("登录错误", (finishResponse as ApiResponse).message);
				}
			}
		} else {
			// 确认是注册流程
			const publicKey = {
				...options,
				challenge: Uint8Array.from(atob(options.challenge.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)),
				user: {
					...options.user,
					id: Uint8Array.from(atob(options.user.id.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))
				},
				excludeCredentials: Array.isArray(options.excludeCredentials)
					? options.excludeCredentials.map((cred: any) => ({
							...cred,
							id: Uint8Array.from(atob(cred.id.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))
					  }))
					: [],
				extensions:
					options.extensions && Object.keys(options.extensions).length > 0
						? {
								...options.extensions,
								appidExclude:
									options.extensions.appidExclude && options.extensions.appidExclude.present
										? Uint8Array.from(atob(options.extensions.appidExclude.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))
										: undefined
						  }
						: {}
			};

			if (!navigator.credentials || !navigator.credentials.create) {
				subLoading.value = false;
				throw new Error("Web Authentication API 不支持在此浏览器上运行。");
			}

			const credential: Credential = (await navigator.credentials.create({ publicKey })) as Credential;

			if (credential) {
				const rawIdBase64Url = btoa(String.fromCharCode(...new Uint8Array(credential.rawId)))
					.replace(/\+/g, "-")
					.replace(/\//g, "_")
					.replace(/=+$/, "");
				const attestationObjectBase64Url = btoa(
					String.fromCharCode(...new Uint8Array((credential.response as AuthenticatorAttestationResponse).attestationObject))
				)
					.replace(/\+/g, "-")
					.replace(/\//g, "_")
					.replace(/=+$/, "");
				const clientDataJSONBase64Url = btoa(String.fromCharCode(...new Uint8Array(credential.response.clientDataJSON)))
					.replace(/\+/g, "-")
					.replace(/\//g, "_")
					.replace(/=+$/, "");

				const response = {
					id: credential.id,
					rawId: rawIdBase64Url,
					type: credential.type,
					response: {
						attestationObject: attestationObjectBase64Url,
						clientDataJSON: clientDataJSONBase64Url
					},
					clientExtensionResults: credential.getClientExtensionResults() || {}
				};

				const obj = {
					username,
					displayName: username,
					credential: JSON.stringify(response)
				};

				const finishResponse: unknown = await authenticate(obj);
				if ((finishResponse as ApiResponse).code === 200) {
					const cookieData = {
						email: (finishResponse as ApiResponse).data.email,
						token: (finishResponse as ApiResponse).data.token,
						nickname: (finishResponse as ApiResponse).data.nickname
					};
					Cookies.value = cookieData;
					isAnimating.value = true;
					setTimeout(() => {
						navigateTo("/");
					}, 950);
					subLoading.value = false;
				} else {
					subLoading.value = false;
					console.error("登录错误", (finishResponse as ApiResponse).message);
				}
			}
		}
	} catch (error) {
		subLoading.value = false;
		console.error("Error during authentication:", error);
	}
};

const bufferDecode = (buffer: string): Uint8Array => {
	return Uint8Array.from(atob(buffer.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
};

const bufferEncode = (buffer: ArrayBuffer): string => {
	return btoa(String.fromCharCode(...new Uint8Array(buffer)))
		.replace(/\+/g, "-")
		.replace(/\//g, "_")
		.replace(/=+$/, "");
};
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
		overflow: visible;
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
		min-height: 360px;
		padding: 26px;
		cursor: default;
		overflow: visible;
		position: relative;
		&_bg {
			width: 100%;
			height: 100%;
			position: absolute;
			border-radius: 32px;
			left: 0;
			top: 0;
			background-color: $bg-FCFCFC;
			transform-origin: top left;
		}
		&_body {
			position: relative;
			z-index: 1;
			transition: transform 0.3s ease;
		}
		.loginForm_bg.animated {
			animation: zoomBg 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
		}
		.loginForm_body.animated {
			animation: zoomBody 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
		}

		@keyframes zoomBody {
			0% {
				transform: translate(0%, 0%);
				opacity: 1;
			}
			50% {
				transform: translate(20px, 20px);
				opacity: 1;
			}
			100% {
				transform: translate(-80%, -70%);
				opacity: 0;
			}
		}
		@keyframes zoomBg {
			0% {
				opacity: 1;
				transform: scale(1, 1);
				-webkit-transform-origin: 0% 0%;
				transform-origin: 0% 0%;
			}
			50% {
				opacity: 0.8;
				transform: scale(0.8, 0.8);
				-webkit-transform-origin: 0% 0%;
				transform-origin: 0% 0%;
			}
			100% {
				opacity: 1;
				transform: translate(-90%, -90%) scale(400%, 400%);
				-webkit-transform-origin: 0% 0%;
				transform-origin: 0% 0%;
				border-radius: 16px;
			}
		}

		h1 {
			font-family: $playfair, serif;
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
