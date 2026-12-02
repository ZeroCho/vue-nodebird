<template>
  <v-container>
    <v-card style="margin-bottom: 20px">
      <v-container>
        {{other.nickname}}
        <v-row>
          <v-col cols="4">{{other.Followings.length}} 팔로잉</v-col>
          <v-col cols="4">{{other.Followers.length}} 팔로워</v-col>
          <v-col cols="4">{{other.Posts.length}} 게시글</v-col>
        </v-row>
      </v-container>
    </v-card>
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
      other() {
        return this.$store.state.users.other;
      },
      mainPosts() {
        return this.$store.state.posts.mainPosts;
      },
    },
    asyncData(app) {
      const store = app.vueApp.config.globalProperties.$store;
      const params = app.$router.currentRoute.value.params;
      return Promise.all([
        store.dispatch('posts/loadUserPosts', {
          userId: params.id,
          reset: true,
        }),
        store.dispatch('users/loadOther', {
          userId: params.id,
        }),
      ]);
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
