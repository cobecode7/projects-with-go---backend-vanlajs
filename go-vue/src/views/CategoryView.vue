<template>
  <div class="category-view">
    <div class="container">
      <h1 class="mb-4">فئة: {{ category ? category.name : slug }}</h1>

      <div v-if="category" class="alert alert-info">
        {{ category.count }} مقال في هذه الفئة
      </div>

      <PostList />
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import PostList from '@/components/blog/PostList.vue'

export default {
  name: 'CategoryView',
  components: {
    PostList
  },
  props: {
    slug: {
      type: String,
      required: true
    }
  },
  computed: {
    ...mapState(['categories']),

    category() {
      return this.categories.find(c => c.slug === this.slug)
    }
  },
  created() {
    if (this.categories.length === 0) {
      this.$store.dispatch('fetchCategories')
    }
  }
}
</script>

<style lang="scss" scoped>
.category-view {
  margin-top: 2rem;
}
</style>
