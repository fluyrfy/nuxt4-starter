import { defineNuxtPlugin } from "#app";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";

export default defineNuxtPlugin(nuxtApp => {
	nuxtApp.vueApp.use(ElementPlus);

	// 全局注册 Element Plus 图标
	for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
		nuxtApp.vueApp.component(key, component);
	}
});
