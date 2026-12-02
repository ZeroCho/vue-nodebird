<template>
  <div>
    <v-container>
      <v-card style="margin-bottom: 20px">
        <v-container>
          <v-list-subheader>내 프로필</v-list-subheader>
          <v-form>
            <v-text-field
              label="닉네임"
              required
            />
            <v-btn color="blue" type="submit">수정</v-btn>
          </v-form>
        </v-container>
      </v-card>
      <v-card style="margin-bottom: 20px">
        <v-container>
          <v-list-subheader>팔로잉</v-list-subheader>
          <follow-list />
        </v-container>
      </v-card>
      <v-card style="margin-bottom: 20px">
        <v-container>
          <v-list-subheader>팔로워</v-list-subheader>
          <follow-list />
        </v-container>
      </v-card>
    </v-container>
  </div>
</template>

<script>
  import FollowList from '~/components/FollowList.vue';

  export default defineNuxtComponent({
    components: {
      FollowList,
    },
    data() {
      return {
        name: 'Nuxt.js',
      };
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
