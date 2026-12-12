// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-schema-org',
    '@nuxt/icon',
    'reka-ui/nuxt',
  ],
  compatibilityDate: '2025-12-21',
  runtimeConfig: {
    backendAddress: 'http://backend:8055',
    staticToken: '',
    reportsIpSalt: '',
  },
  app: {
    head: {
      title: 'DnD Vault',
      htmlAttrs: {
        lang: 'ru',
      },
      script: [
        {
          src: 'https://stats.codecliffs.ru/script.js',
          defer: true,
          'data-website-id': 'a10ae2b7-497b-4b10-8b21-e2c1dac0bad3',
          'data-performance': true,
          'data-errors': true,
        },
      ],
      link: [
        {
          rel: 'manifest',
          href: '/site.webmanifest',
        },
        {
          rel: 'icon',
          type: 'image/png',
          href: '/favicon-32x32.png',
        },
        {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
          href: '/fonts/Roboto.woff2',
          fetchpriority: 'low',
        },
      ],
      meta: [
        {property: 'og:locale', content: 'ru_RU'},
        {
          property: 'og:image',
          content: 'https://dndvault.ru/apple-touch-icon.png',
        },
      ],
    },
    buildAssetsDir: '/_vault/',
    rootId: '__vault',
  },
  site: {
    url: 'https://dndvault.ru',
    name: 'DnD Vault',
  },
  robots: {
    disallow: ['/_vault/builds/meta/*'],
  },
  sitemap: {
    sources: [
      '/api/__sitemap__/backgrounds',
      '/api/__sitemap__/books',
      '/api/__sitemap__/equipment',
      '/api/__sitemap__/facilities',
      '/api/__sitemap__/feats',
      '/api/__sitemap__/magic-items',
      '/api/__sitemap__/monsters',
      '/api/__sitemap__/rules',
      '/api/__sitemap__/spells',
    ],
  },
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  css: ['~/assets/css/styles.css'],
  nitro: {
    serveStatic: false,
    devStorage: {
      cache: {
        driver: 'memory',
      },
    },
  },
  vite: {
    optimizeDeps: {
      include: ['marked', 'reka-ui', '@floating-ui/vue'],
    },
  },
  routeRules: {
    '/backgrounds/**': {swr: 3600},
    '/equipment/**': {swr: 3600},
    '/facilities/**': {swr: 3600},
    '/feats/**': {swr: 3600},
    '/magic-items/**': {swr: 3600},
    '/monsters/**': {swr: 3600},
    '/rules/**': {swr: 3600},
    '/spell-cards/**': {swr: 3600},
    '/spells/**': {swr: 3600},
  },
})
