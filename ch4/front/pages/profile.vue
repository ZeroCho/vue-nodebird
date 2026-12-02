<template>
  <div>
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
            <v-btn theme="dark" color="blue" type="submit">수정</v-btn>
          </v-form>
        </v-container>
      </v-card>
      <v-card style="margin-bottom: 20px">
        <v-container>
          <v-list-subheader>팔로잉</v-list-subheader>
          <follow-list :users="followingList" :remove="removeFollowing" />
          <v-btn @click="loadMoreFollowings" v-if="hasMoreFollowing" theme="dark" color="blue" style="width: 100%">더보기</v-btn>
        </v-container>
      </v-card>
      <v-card style="margin-bottom: 20px">
        <v-container>
          <v-list-subheader>팔로워</v-list-subheader>
          <follow-list :abc="abc" :users="followerList" :remove="removeFollower" />
          <v-btn @click="loadMoreFollowers" v-if="hasMoreFollower" theme="dark" color="blue" style="width: 100%">더보기</v-btn>
        </v-container>
      </v-card>
    </v-container>
  </div>
</template>

<script setup>
definePageMeta({ middleware: 'authenticated' });
</script>

<script>
  import FollowList from '~/components/FollowList.vue';

  export default defineNuxtComponent({
    components: {
      FollowList,
    },
    data() {
      return {
        valid: false,
        nickname: '',
        nicknameRules: [
          v => !!v || '닉네임을 입력하세요.',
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
      store.dispatch('users/loadFollowers');
      store.dispatch('users/loadFollowings');
    },
    methods: {
      onChangeNickname() {
        this.$store.dispatch('users/changeNickname', {
          nickname: this.nickname,
        });
      },
      removeFollowing(id) {
        this.$store.dispatch('users/removeFollowing', { id });
      },
      removeFollower(id) {
        this.$store.dispatch('users/removeFollower', { id });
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
        title: '프로필',
      };
    },

  });
</script>

<style>

</style>
