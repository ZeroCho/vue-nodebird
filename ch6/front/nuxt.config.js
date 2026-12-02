export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  srcDir: '.',
  dir: { public: 'static' },
  app: { head: {
    title: 'NodeBird',
    meta: [{
      charset: 'utf-8',
    }, {
      name: 'viewport',
      content: 'width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=1.0,user-scalable=yes,viewport-fit=cover',
    }, {
      'http-equiv': 'X-UA-Compatible', content: 'IE=edge',
    }, {
      key: 'desc', name: 'description', content: '제로초의 NodeBird SNS',
    }, {
      key: 'ogtitle', name: 'og:title', content: 'NodeBird',
    }, {
      key: 'ogdesc', name: 'og:description', content: '제로초의 NodeBird SNS',
    }, {
      key: 'ogtype', property: 'og:type', content: 'website',
    }, {
      key: 'ogimage', property: 'og:image', content: 'https://vue.nodebird.com/vue-nodebird.png',
    }, {
      key: 'ogurl', property: 'og:url', content: 'https://vue.nodebird.com',
    }],
    link: [{ rel: 'shortcut icon', href: '/vue-nodebird.png' }],
  } },
  devServer: { port: 3081 },
  runtimeConfig: { public: { apiBase: process.env.NODE_ENV === 'production' ? 'https://api.nodebird.com/api' : 'http://localhost:3085' } },
  css: ['vuetify/styles', '@mdi/font/css/materialdesignicons.css'],
  build: { transpile: ['vuetify'] },
});
