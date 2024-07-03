export default defineNuxtConfig({
	typescript: {
		typeCheck: true
	},
	css: ["element-plus/dist/index.css", "@/assets/scss/all.scss"],
	modules: ["@element-plus/nuxt"],
	devServer: {
		host: "0.0.0.0",
		port: 3000
	},
	app: {
		head: {
			title: "Nuxt3",
			meta: [{ name: "description", content: "Everything about - Nuxt-3" }],
			link: [{ rel: "stylesheet", href: "https://fonts.googleapis.com/icon?family=Material+Icons" }]
		}
	},
	runtimeConfig: {
		public: {
			API_BASE: process.env.API_BASE
		}
	},
	plugins: ["~/plugins/vh.client.js"],
	devtools: { enabled: true },
	vite: {
		css: {
			preprocessorOptions: {
				scss: {
					additionalData: '@import "assets/scss/config/_mixins.scss";'
				}
			}
		}
	}
});
