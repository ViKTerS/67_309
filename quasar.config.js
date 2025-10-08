// quasar.config.js
// Configuration for your app
// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file

import { defineConfig } from '#q-app/wrappers'

export default defineConfig((/* ctx */) => {
  return {
    // App boot files
    boot: [],

    // CSS files
    css: ['app.scss'],

    // Quasar extras
    extras: ['roboto-font', 'material-icons'],

    // Build configuration
    build: {
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari14'],
        node: 'node20',
      },
      vueRouterMode: 'hash',
      publicPath: '/67_309/', // ชื่อ repo สำหรับ GitHub Pages
    },

    // HTML variables
    htmlVariables: {
      title: '67-309 Basic Form Project',
    },

    // Dev server
    devServer: {
      open: true,
    },

    // Quasar framework
    framework: {
      config: {},
      plugins: [],
    },

    // Animations
    animations: [],

    // SSR
    ssr: {
      prodPort: 3000,
      middlewares: ['render'],
      pwa: false,
    },

    // PWA
    pwa: {
      workboxMode: 'GenerateSW',
    },

    // Cordova
    cordova: {},

    // Capacitor
    capacitor: {
      hideSplashscreen: true,
    },

    // Electron
    electron: {
      preloadScripts: ['electron-preload'],
      inspectPort: 5858,
      bundler: 'packager',
      builder: {
        appId: '67-309',
      },
    },

    // Browser Extension (BEX)
    bex: {
      extraScripts: [],
    },
  }
})
