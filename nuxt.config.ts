import { defineNuxtConfig } from 'nuxt/config'
import pkg from './package.json'

export default defineNuxtConfig({
  nitro: {
    preset: 'node-server',
  },
  modules: [
    '@element-plus/nuxt',
    [
      '@nuxtjs/i18n',
      {
        strategy: 'no_prefix',
        defaultLocale: 'zh-TW',
        lazy: true,
        locales: [
          { code: 'zh-TW', iso: 'zh-TW', file: 'zh-TW.json', name: '繁體中文' },
          { code: 'en', iso: 'en-US', file: 'en.json', name: 'English' },
        ],
        vueI18n: './i18n.config.ts',
        detectBrowserLanguage: false,
      },
    ],
    '@nuxt/eslint',
    'nuxt-fsd',
    '@pinia/nuxt',
  ],
  plugins: [
    '~/plugins/vh.client.js',
    '~/plugins/element-plus.ts',
    '~/plugins/element-loading.client.ts',
  ],
  devtools: { enabled: true },
  app: {
    head: {
      title: 'Nuxt Starter',
      meta: [{ name: 'description', content: 'Yuntek - Nuxt Starter' }],
      htmlAttrs: {
        lang: 'zh-Hant',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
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
  css: ['element-plus/dist/index.css', '@/assets/scss/base/global.scss'],
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:9402',
      wsBase: 'ws://localhost:6833',
      appVersion: pkg.version,
    },
  },
  devServer: {
    host: '0.0.0.0',
    port: Number(process.env.NUXT_PORT) || 3000,
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/scss/tools" as *;',
        },
      },
    },
  },
  typescript: {
    typeCheck: true,
  },
})
