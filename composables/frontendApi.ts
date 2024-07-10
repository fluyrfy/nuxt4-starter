import { useCustomApi } from "~/utils/request";

export const frontendApi = () => {
	// 確認帳號登入類型 0代表帳號不存在 5是免密碼登入
	const check_account_exist_and_type = async (obj: { username: string }) => {
		const formData = new FormData();
		formData.append("username", obj.username);
		const ApiObj = {
			method: "POST" as "POST",
			url: "/account/check_account_exist_and_type",
			params: formData,
			contentType: undefined,
			responseTypeText: "json" as "json",
			auth: false
		};
		const res = await useCustomApi(ApiObj);
		return res;
	};

	// 登入帳號
	const account_login = async (obj: { username: string; password: string }) => {
		const formData = new FormData();
		formData.append("username", obj.username);
		formData.append("password", obj.password);
		const ApiObj = {
			method: "POST" as "POST",
			url: "/account/login",
			params: formData,
			contentType: undefined,
			responseTypeText: "json" as "json",
			auth: false
		};
		const res = await useCustomApi(ApiObj);
		return res;
	};

	// 登出帳號
	const account_logout = async () => {
		const formData = new FormData();
		const ApiObj = {
			method: "POST" as "POST",
			url: "/account/logout",
			params: formData,
			contentType: undefined,
			responseTypeText: "json" as "json",
			auth: true
		};
		const res = await useCustomApi(ApiObj);
		return res;
	};

	return {
		check_account_exist_and_type,
		account_login,
		account_logout
	};
};
