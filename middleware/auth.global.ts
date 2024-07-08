import { defineNuxtRouteMiddleware } from "nuxt/app";
export default defineNuxtRouteMiddleware((to, from) => {
	const isLoggedIn = false;
	if (to.fullPath !== "/login") {
		// if (isLoggedIn) {
		// 	return navigateTo(to.fullPath);
		// }
		// return navigateTo("/login")
	}
});
