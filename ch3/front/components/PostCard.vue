<template>
  <div style="margin-bottom: 20px">
    <v-card>
      <v-img />
      <v-card-title>
        <h3>
          <nuxt-link :to="'/user/' + post.id">{{post.User.nickname}}</nuxt-link>
        </h3>
      </v-card-title>
      <v-card-text>
        <div>
          <div>{{post.content}}</div>
        </div>
      </v-card-text>
      <v-card-actions>
        <v-btn variant="text" color="orange">
          <v-icon>mdi-twitter-retweet</v-icon>
        </v-btn>
        <v-btn variant="text" color="orange">
          <v-icon>mdi-heart-outline</v-icon>
        </v-btn>
        <v-btn variant="text" color="orange" @click="onToggleComment">
          <v-icon>mdi-comment-outline</v-icon>
        </v-btn>
        <v-menu offset-y open-on-hover>
          <template v-slot:activator="{ props }">
            <v-btn variant="text" color="orange" v-bind="props">
              <v-icon>mdi-dots-horizontal</v-icon>
            </v-btn>
          </template>
          <div style="background: white">
            <v-btn theme="dark" color="red" @click="onRemovePost">삭제</v-btn>
            <v-btn variant="text" color="orange" @click="onEditPost">수정</v-btn>
          </div>
        </v-menu>
      </v-card-actions>
    </v-card>
    <template v-if="commentOpened">
      <comment-form :post-id="post.id" />
      <v-list>
        <v-list-item v-for="c in post.Comments" :key="c.id">
          <v-avatar color="teal">
            <span>{{c.User.nickname[0]}}</span>
          </v-avatar>
          <div>
            <h3>{{c.User.nickname}}</h3>
            <div>{{c.content}}</div>
          </div>
        </v-list-item>
      </v-list>
    </template>
  </div>
</template>

<script>
  import CommentForm from '~/components/CommentForm.vue';

  export default {
    components: {
      CommentForm,
    },
    props: {
      post: {
        type: Object,
        required: true,
      },
    },
    data() {
      return {
        commentOpened: false,
      };
    },
    methods: {
      onRemovePost() {
        this.$store.dispatch('posts/remove', {
          id: this.post.id,
        });
      },
      onEditPost() {

      },
      onToggleComment() {
        this.commentOpened = !this.commentOpened;
      },
    },
  };
</script>

<style scoped>
  a {
    color: inherit;
    text-decoration: none;
  }
</style>
