export const useUtils = () => {
	const generalList = ref([
		{
			label: "主題",
			theme: "system",
			options: [
				{
					label: "系統",
					value: "system"
				}
			],
			type: 1 // 1: select, 2: btn
		},
		{
			label: "語言",
			theme: "automatic",
			options: [
				{
					label: "自動偵測",
					value: "automatic"
				}
			],
			type: 1 // 1: select, 2: btn
		},
		{
			label: "在此裝置中登出",
			btnText: "登出",
			type: 2, // 1: select, 2: btn
			method: () => {
				const Cookies = useCookie("user");
				const { account_logout } = frontendApi();
				Cookies.value = null;
				navigateTo("/login");
				account_logout();
			}
		}
	]);
	return {
		generalList
	};
};
