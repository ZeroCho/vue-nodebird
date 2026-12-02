export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  srcDir: '.',
  dir: { public: 'static' },
  app: { head: { title: 'NodeBird' } },
  devServer: { port: 3000 },
  runtimeConfig: { public: { apiBase: 'http://localhost:3085' } },
  css: ['vuetify/styles', '@mdi/font/css/materialdesignicons.css'],
  build: { transpile: ['vuetify'] },
});
