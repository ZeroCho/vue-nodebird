<template>
  <v-container>
    <div>
      <post-card v-for="p in mainPosts" :key="p.id" :post="p" />
    </div>
  </v-container>
</template>

<script>
  import PostCard from '~/components/PostCard.vue';

  export default defineNuxtComponent({
    components: {
      PostCard,
    },
    data() {
      return {
        name: 'Nuxt.js',
      };
    },
    computed: {
      mainPosts() {
        return this.$store.state.posts.mainPosts;
      },
    },
    asyncData(app) {
      const store = app.vueApp.config.globalProperties.$store;
      const params = app.$router.currentRoute.value.params;
      return store.dispatch('posts/loadHashtagPosts', {
        hashtag: encodeURIComponent(params.id),
        reset: true,
      });
    },
    mounted() {
      window.addEventListener('scroll', this.onScroll);
    },
    beforeUnmount() {
      window.removeEventListener('scroll', this.onScroll);
    },
    methods: {
      onScroll() {
        console.log('scroll');
        if (window.scrollY + document.documentElement.clientHeight > document.documentElement.scrollHeight - 300) {
          if (this.hasMorePost) {
            this.$store.dispatch('posts/loadPosts');
          }
        }
      },
    },
  });
</script>

<style>

</style>
