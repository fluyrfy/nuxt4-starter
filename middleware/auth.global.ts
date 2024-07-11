import { defineNuxtRouteMiddleware } from "nuxt/app";
export default defineNuxtRouteMiddleware((to, from) => {
	let userCookie = ref({
		email: "",
		token: "",
		nickname: ""
	});
	let isLoggedIn = false;

	userCookie = useCookie("user");
	console.log("userCookie", userCookie.value);
	if (
		userCookie.value !== null &&
		userCookie.value !== undefined &&
		userCookie.value.token !== null &&
		userCookie.value.token !== undefined &&
		userCookie.value.token !== ""
	) {
		isLoggedIn = true;
	} else {
		isLoggedIn = false;
	}
	if (to.fullPath !== "/login" && !isLoggedIn) {
		return navigateTo("/login");
	} else if (to.fullPath === "/login" && isLoggedIn) {
		return navigateTo("/");
	}
});
