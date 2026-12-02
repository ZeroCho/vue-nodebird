import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';

export default defineNuxtPlugin(app => {
  app.vueApp.use(createVuetify({ components, directives, ssr: true }));
});
