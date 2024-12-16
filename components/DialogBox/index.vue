<template>
	<client-only>
		<div class="CMPT-dialogBox">
			<div ref="dialogBoxElement" class="CMPT-dialogBox_element" @scroll="handleScroll">
				<div class="CMPT-dialogBox_element--body">
					<DialogBoxQuestionDialog :questionDialog="questionDialog" :isLoading="isLoading" :flowStatus="flowStatus" />
				</div>
			</div>
			<div class="CMPT-dialogBox_inputArea">
				<el-button v-if="scrollBtn" type="primary" class="scrollBtn" @click="scrollBottom"> ▶ </el-button>

				<div class="inputArea">
					<el-button class="icon">
						<img src="~/public/icon/explain_icon.svg" alt="" />
					</el-button>
					<el-input
						ref="textareaRef"
						v-model="input"
						:autosize="{ minRows: 1, maxRows: 8 }"
						type="textarea"
						resize="none"
						:placeholder="$t('sendMessageTo') + 'YG_Pilot'"
						@keydown="handleShiftEnter"
						@keydown.enter.prevent
						class="textareaElement"
					/>
					<el-button v-if="!isLoading" class="icon" @click="pushMessage(input)">
						<img src="~/public/icon/sendOut.svg" alt="" />
					</el-button>
					<el-button v-else class="icon" @click="pauseMessage()">
						<img src="~/public/icon/pause-circle.svg" alt="" />
					</el-button>
				</div>
				<span class="text">YGpilot 可能會提供不準確的資訊。請查核重要資訊。</span>
			</div>
		</div>
	</client-only>
</template>

<script setup>
import { useVersionStore } from "~/stores/version";
import { v4 as uuidv4 } from "uuid";
const { monitor_test } = frontendApi();
const { questionDialog } = dialogBox();
const textareaRef = ref(null);
const input = ref("");
const dialogBoxElement = ref(null);
const scrollBtn = ref(false);
const monitorPause = ref(false);
const messages = ref([]);
const isLoading = ref(false);
const flowStatus = ref("");
const uuid = ref();
const socket = ref(null);
let lastScrollTop = 0;
const config = useRuntimeConfig();

const versionStore = useVersionStore();
// 使用者輸入訊息(推送)
const pushMessage = async question => {
	const messageObj = {
		type: 1,
		content: question
	};
	questionDialog.value.push(messageObj);
	input.value = "";
	scrollBottom();
	const key = await importKey();
	const dialogHash = `${uuid.value}-${Date.now()}`;
	const dataObject = {
		uuid: uuid.value,
		dialogHash
	};
	const encryptedData = await encryptData(key, dataObject);
	const wsUrl = versionStore.version ? config.public.wsUrlV2 : config.public.wsUrl;

	socket.value = new WebSocket(`${wsUrl}/${encryptedData}`);
	if (socket.value) {
		socket.value.onopen = async () => {
			isLoading.value = true;
			question = await encryptData(key, question);

			const message = {
				question
			};
			socket.value.send(JSON.stringify(message));
			const resObj = {
				type: 0,
				content: ""
			};
			questionDialog.value.push(resObj);
			nextTick(() => {
				scrollBottom();
			});

			socket.value.onmessage = async function (event) {
				const data = JSON.parse(event.data);
				if (data.status) {
					flowStatus.value = data.status;
				}
				if (data.answer) {
					isLoading.value = false;
					// messages.value.push(data.answer);
					// questionDialog.value[questionDialog.value.length - 1].content.push(data.answer);
					const decryptedAnswer = await decryptData(data.answer, key);
					questionDialog.value[questionDialog.value.length - 1].content += decryptedAnswer;
					// const observer = new MutationObserver(mutationsList => {
					// 	mutationsList.forEach(mutation => {
					// 		if (mutation.type === "childList") {
					// 			const addedNodes = Array.from(mutation.addedNodes);
					// 			const imgElements = addedNodes.filter(node => node.tagName === "IMG");

					// 			if (imgElements.length > 0) {
					// 				let loadedImages = 0;
					// 				imgElements.forEach(img => {
					// 					img.onload = () => {
					// 						loadedImages++;
					// 						if (loadedImages === imgElements.length) {
					// 							// Once all images are loaded, scroll to the bottom
					// 							scrollBottom();
					// 						}
					// 					};
					// 				});
					// 			}
					// 		}
					// 	});
					// });

					// Start observing changes in the DOM
					// observer.observe(document.querySelector(".CMPT-dialogBox_element"), {
					// 	childList: true,
					// 	subtree: true
					// });
					nextTick(() => {
						scrollBottom();
					});
				}
				if (data.suggested_questions?.length > 0) {
					showSuggestedQuestions(data.suggested_questions);
					nextTick(() => {
						scrollBottom();
					});
				}
			};
			socket.value.onclose = function () {
				if (questionDialog.value[questionDialog.value.length - 1].content.length == 0) {
					alert("發生意外錯誤，請重試");
					location.reload();
				}
			};
		};
	}
	// getMonitor_test(message);
};

async function decryptData(base64Data, key) {
	const encryptedData = Uint8Array.from(atob(base64Data.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));

	const iv = encryptedData.slice(0, 16);
	const ciphertext = encryptedData.slice(16);

	const decrypted = await window.crypto.subtle.decrypt(
		{
			name: "AES-CBC",
			iv: iv
		},
		key,
		ciphertext
	);

	const decoder = new TextDecoder();
	const decryptedText = decoder.decode(decrypted);
	// console.log(JSON.parse(decryptedText.replace(/^"|"$/g, "")));

	// 解析 Unicode 字符串
	return JSON.parse(decodeUnicodeString(decryptedText));
}

function decodeUnicodeString(unicodeStr) {
	return unicodeStr.replace(/\\u([\dA-F]{4})/gi, (match, group) => String.fromCharCode(parseInt(group, 16)));
}
async function importKey() {
	// 確認密鑰長度是否符合要求（16、24 或 32 字節）
	const stringKey = config.public.ENCODED_KEY;

	if (![16, 24, 32].includes(stringKey.length)) {
		throw new Error("Invalid key length. Must be 16, 24, or 32 characters.");
	}

	const rawKey = new TextEncoder().encode(stringKey);
	return await window.crypto.subtle.importKey(
		"raw",
		rawKey,
		{
			name: "AES-CBC"
		},
		false,
		["encrypt", "decrypt"]
	);
}
const encryptData = async (key, data) => {
	const jsonData = typeof data === "object" ? JSON.stringify(data) : data;
	const iv = window.crypto.getRandomValues(new Uint8Array(16));
	const encoder = new TextEncoder();
	const encodedData = encoder.encode(jsonData);

	// 執行加密
	const encryptedData = await window.crypto.subtle.encrypt(
		{
			name: "AES-CBC",
			iv: iv
		},
		key,
		encodedData
	);

	// 將 IV 和加密後的密文組合起來（這裡用 Uint8Array）
	const ivAndCiphertext = new Uint8Array(iv.length + encryptedData.byteLength);
	ivAndCiphertext.set(iv);
	ivAndCiphertext.set(new Uint8Array(encryptedData), iv.length);

	// 將結果轉為 Base64 字符串（URL 安全格式）
	return btoa(String.fromCharCode(...ivAndCiphertext))
		.replace(/\+/g, "-")
		.replace(/\//g, "_")
		.replace(/=+$/, "");
	// const key = CryptoJS.enc.Latin1.parse(config.public.ENCODED_KEY);
	// CryptoJS.enc;
	// // const key = CryptoJS.enc.Utf8.parse(config.public.ENCODED_KEY);
	// console.log(key);

	// if (![16, 24, 32].includes(key.sigBytes)) {
	// 	throw new Error("Invalid encryption key length. Must be 16, 24, or 32 bytes.");
	// }
	// // const iv = generateRandomIV();
	// const combinedData = JSON.stringify({ uuid, data });
	// const encrypted = CryptoJS.AES.encrypt(combinedData, key, {
	// 	iv: iv,
	// 	mode: CryptoJS.mode.CBC,
	// 	padding: CryptoJS.pad.Pkcs7
	// });

	// const ivAndCiphertext = iv.concat(encrypted.ciphertext);
	// return ivAndCiphertext.toString(CryptoJS.enc.Hex);
};
const showSuggestedQuestions = suggestedQuestions => {
	const messageElements = document.querySelectorAll(".text-primary.markdown-body.animation");
	const lastMessageElement = messageElements[messageElements.length - 1];

	if (lastMessageElement) {
		// 創建按鈕區域
		const suggestionBox = document.createElement("div");
		suggestionBox.classList.add("suggestion-box");
		suggestionBox.innerHTML = "您可能還想問： <br /><br />";

		// 為每個推薦問題創建按鈕
		suggestedQuestions.forEach(question => {
			const questionButton = document.createElement("button");
			questionButton.classList.add("el-button", "el-button--primary", "is-plain");
			questionButton.textContent = question;
			questionButton.onclick = () => pushMessage(question);
			suggestionBox.appendChild(questionButton);
		});
		lastMessageElement.appendChild(suggestionBox);
	}
};
const getMonitor_test = async message => {
	const msg = message;
	monitorPause.value = true;
	const monitor = {
		type: 0,
		content: "",
		loading: true
	};
	questionDialog.value.push(monitor);
	nextTick(() => {
		scrollBottom();
	});
	const res = await monitor_test(msg);
	if (res.code === 200) {
		questionDialog.value.forEach(function (item) {
			if (item.type === 0 && item.loading) {
				item.content = res.message;
				delete item.loading;
			}
		});
		nextTick(() => {
			scrollBottom();
		});
		monitorPause.value = false;
	} else {
		// console.log(res);
		monitorPause.value = false;
	}
};

// 暫停訊息
const pauseMessage = () => {
	questionDialog.value.forEach(function (item) {
		if (item.type === 0 && item.loading) {
			item.content = "";
			delete item.loading;
		}
	});
	monitorPause.value = false;
};

// 滾到底部
const scrollBottom = () => {
	if (dialogBoxElement.value) {
		dialogBoxElement.value.scrollTo({
			top: dialogBoxElement.value.scrollHeight,
			behavior: "smooth" // 平滑滚动
		});
	}
};
const handleScroll = event => {
	const element = event.target;
	const currentScrollTop = event.target.scrollTop;
	// 距離底部的距離：
	const bottomVal = element.scrollHeight - (element.scrollTop + element.clientHeight);
	// 向上滾動
	if (currentScrollTop < lastScrollTop && bottomVal !== 0) {
		scrollBtn.value = true;
	} else if (bottomVal === 0) {
		scrollBtn.value = false;
	}
	lastScrollTop = currentScrollTop;
};
const handleShiftEnter = event => {
	if (!event.shiftKey && event.keyCode == 13 && input.value !== "" && !monitorPause.value) {
		pushMessage(input.value);
	} else if ((event.shiftKey && event.keyCode == 13) || (!event.shiftKey && event.keyCode == 13)) {
		const textareaElement = document.querySelectorAll(".textareaElement .el-textarea__inner")[0];
		input.value += "\n";
		nextTick(() => {
			textareaElement.scrollTo({
				top: textareaElement.scrollHeight
			});
		});
	}
};
onMounted(() => {
	uuid.value = uuidv4();
	nextTick(() => {
		if (textareaRef.value) {
			textareaRef.value.focus();
		}
	});
});
</script>

<style lang="scss">
.suggestion-box {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
	button {
		width: fit-content;
	}
}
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
		position: relative;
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
	.scrollBtn {
		width: 30px;
		height: 30px;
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
