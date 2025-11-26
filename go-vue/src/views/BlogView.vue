<template>
  <div class="blog-view">
    <div class="container">
      <h1 class="mb-4">المدونة</h1>

      <div v-if="searchQuery" class="alert alert-info">
        نتائج البحث عن: "{{ searchQuery }}"
      </div>

      <PostList />
    </div>
  </div>
</template>

<script>
import PostList from '@/components/blog/PostList.vue'

export default {
  name: 'BlogView',
  components: {
    PostList
  },
  computed: {
    searchQuery() {
      return this.$route.query.search || ''
    }
  }
}
</script>

<style lang="scss" scoped>
.blog-view {
  margin-top: 2rem;
}
</style>
