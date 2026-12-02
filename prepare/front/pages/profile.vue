<template>
  <v-container>
    <v-card style="margin-bottom: 20px">
      <v-container>
        <v-list-subheader>내 프로필</v-list-subheader>
        <v-form v-model="valid" @submit.prevent="onChangeNickname">
          <v-text-field
            v-model="nickname"
            label="닉네임"
            :rules="nicknameRules"
            required
          />
          <v-btn color="blue" class="white--text" type="submit" :disabled="!valid">
            수정
          </v-btn>
        </v-form>
      </v-container>
    </v-card>
    <v-card style="margin-bottom: 20px">
      <v-container>
        <v-list-subheader>팔로잉</v-list-subheader>
        <follow-list :list="followingList" :on-remove-user="removeFollowing" />
        <v-btn v-if="hasMoreFollowing" theme="dark" color="blue" style="width: 100%" @click="loadMoreFollowings" >더보기</v-btn>
      </v-container>
    </v-card>
    <v-card style="margin-bottom: 20px">
      <v-container>
        <v-list-subheader>팔로워</v-list-subheader>
        <follow-list :list="followerList" :on-remove-user="removeFollower" />
        <v-btn v-if="hasMoreFollower" theme="dark" color="blue" style="width: 100%" @click="loadMoreFollowers" >더보기</v-btn>
      </v-container>
    </v-card>
  </v-container>
</template>
<script setup>
definePageMeta({ middleware: 'authenticated' });
</script>

<script>
  import FollowList from '../components/FollowList';

  export default defineNuxtComponent({
    components: {
      FollowList,
    },
    data() {
      return {
        valid: false,
        nickname: '',
        nicknameRules: [
          v => !!v || '닉네임은 필수입니다.',
        ],
      };
    },
    computed: {
      followerList() {
        return this.$store.state.users.followerList;
      },
      followingList() {
        return this.$store.state.users.followingList;
      },
      hasMoreFollowing() {
        return this.$store.state.users.hasMoreFollowing;
      },
      hasMoreFollower() {
        return this.$store.state.users.hasMoreFollower;
      },
    },
    asyncData(app) {
      const store = app.vueApp.config.globalProperties.$store;
      console.log('fetch');
      store.dispatch('users/loadFollowers', { offset: 0 });
      return store.dispatch('users/loadFollowings', { offset: 0 });
    },
    methods: {
      onChangeNickname() {
        this.$store.dispatch('users/changeNickname', {
          nickname: this.nickname,
        });
      },
      onUnfollow(id) {
        this.$store.dispatch('users/unfollow', {
          userId: id,
        });
      },
      removeFollowing(userId) {
        this.$store.dispatch('users/unfollow', { userId });
      },
      removeFollower(userId) {
        this.$store.dispatch('users/removeFollower', { userId });
      },
      loadMoreFollowers() {
        this.$store.dispatch('users/loadFollowers');
      },
      loadMoreFollowings() {
        this.$store.dispatch('users/loadFollowings');
      },
    },
    head() {
      return {
        title: '프로필 | NodeBird',
      };
    },

  });
</script>
