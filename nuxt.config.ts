import { defineNuxtConfig } from 'nuxt/config'
export default defineNuxtConfig({
  typescript: {
    typeCheck: true,
  },
  css: ['element-plus/dist/index.css', '@/assets/scss/base/global.scss'],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/scss/tools" as *;',
        },
      },
    },
  },
  modules: [
    '@element-plus/nuxt',
    '@nuxtjs/i18n',
    'nuxt-swiper',
    '@nuxt/eslint',
  ],
  devServer: {
    host: '0.0.0.0',
    port: 3000,
  },
  app: {
    head: {
      title: 'YGP | 智能助手 立即探索',
      meta: [{ name: 'description', content: 'Everything about - Nuxt-3' }],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/YG_Pilot.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400..900&display=swap',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@100..900&display=swap',
        },
        {
          rel: 'stylesheet',
          href: 'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css',
        },
      ],
      script: [],
    },
  },
  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'zh-TW',
    lazy: true,
    langDir: 'locales',
    locales: [
      { code: 'zh-TW', iso: 'zh-TW', file: 'zh-TW.json', name: '繁體中文' },
      { code: 'en', iso: 'en-US', file: 'en.json', name: 'English' },
    ],
    vueI18n: './i18n.config.ts',
    detectBrowserLanguage: false,
  },
  runtimeConfig: {
    public: {
      API_BASE: process.env.API_BASE || 'http://localhost:18187',
      wsUrl: process.env.WS_URL || 'ws://localhost:18187',
      ENCODED_KEY: process.env.ENCODED_KEY,
    },
  },
  plugins: ['~/plugins/vh.client.js', '~/plugins/element-plus.ts'],
  devtools: { enabled: true },
})
