export default defineNuxtRouteMiddleware(() => {
  const store = useNuxtApp().vueApp.config.globalProperties.$store;
  if (!store.state.users.me) return navigateTo('/');
});
