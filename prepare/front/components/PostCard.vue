<template>
  <div style="margin-bottom: 20px">
    <v-card>
      <div v-if="post.RetweetId && post.Retweet">
        <v-list-subheader>{{post.User.nickname}}님이 리트윗하셨습니다.</v-list-subheader>
        <v-card style="margin: 0 20px">
          <PostContent :post="post.Retweet" />
        </v-card>
      </div>
      <PostContent v-else :post="post" />
      <v-card-actions>
        <v-btn variant="text" color="orange" @click="onRetweet">
          <v-icon>mdi-twitter-retweet</v-icon>
        </v-btn>
        <v-btn variant="text" color="orange" @click="onClickHeart">
          <v-icon>{{heartIcon}}</v-icon>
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
      <comment-form v-if="me" :post-id="post.id" />
      <v-list>
        <v-list-item v-for="c in post.Comments" :key="c.id">
          <v-avatar color="teal">
            <span class="white--text headline">{{c.User.nickname[0]}}</span>
          </v-avatar>
          <div>
            <v-list-item-title>{{c.User.nickname}}</v-list-item-title>
            <v-list-item-subtitle>{{c.content}}</v-list-item-subtitle>
          </div>
        </v-list-item>
      </v-list>
    </template>
  </div>
</template>

<script>
  import PostContent from './PostContent.vue';
  import CommentForm from './CommentForm.vue';

  export default {
    components: {
      PostContent,
      CommentForm,
    },
    props: {
      post: Object,
    },
    data() {
      return {
        commentOpened: false,
      };
    },
    computed: {
      liked() {
        const me = this.$store.state.users.me;
        const liked = (this.post.Likers || []).find(v => v.id === (me && me.id));
        return !!liked;
      },
      heartIcon() {
        return this.liked
          ? 'mdi-heart'
          : 'mdi-heart-outline';
      },
      me() {
        return this.$store.state.users.me;
      },
      hasMorePost() {
        return this.$store.state.posts.hasMorePost;
      },
    },
    mounted() {
      window.addEventListener('scroll', this.onScroll);
    },
    beforeUnmount() {
      window.removeEventListener('scroll', this.onScroll);
    },
    methods: {
      onToggleComment() {
        if (!this.commentOpened) {
          this.$store.dispatch('posts/loadComments', {
            postId: this.post.id,
          });
        }
        this.commentOpened = !this.commentOpened;
      },
      onRemovePost() {
        this.$store.dispatch('posts/remove', {
          postId: this.post.id,
        });
      },
      onEditPost() {

      },
      onScroll() {
        if (window.scrollY + document.documentElement.clientHeight > document.documentElement.scrollHeight - 300) {
          if (this.hasMorePost) {
            this.$store.dispatch('posts/loadPosts');
          }
        }
      },
      onRetweet() {
        if (!this.me) {
          return alert('로그인이 필요합니다.');
        }
        this.$store.dispatch('posts/retweet', {
          postId: this.post.id,
        });
      },
      onClickHeart() {
        if (!this.me) {
          return alert('로그인이 필요합니다.');
        }
        if (this.liked) {
          return this.$store.dispatch('posts/unlikePost', {
            postId: this.post.id,
          });
        }
        return this.$store.dispatch('posts/likePost', {
          postId: this.post.id,
        });
      },
    },
  };
</script>
