import axios from 'axios';
import { createStore } from 'vuex';
import * as root from '../store/index.js';
import * as users from '../store/users.js';
import * as posts from '../store/posts.js';

export default defineNuxtPlugin(async app => {
  const store = createStore({ ...root, modules: {
    users: { ...users, namespaced: true },
    posts: { ...posts, namespaced: true },
  } });
  store.$axios = axios.create({ baseURL: useRuntimeConfig().public.apiBase,
    headers: import.meta.server ? useRequestHeaders(['cookie']) : {}, maxRedirects: 0 });
  app.vueApp.use(store);
  if (import.meta.server) {
    if (root.actions?.nuxtServerInit) await store.dispatch('nuxtServerInit', { req: useRequestEvent().node.req });
    app.hook('app:rendered', () => { app.payload.state.nodebird = store.state; });
  } else if (app.payload.state.nodebird) {
    store.replaceState(app.payload.state.nodebird);
  }
});
