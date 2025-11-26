<template>
  <div class="blog-post-view">
    <div class="container">
      <PostView :slug="slug" />
    </div>
  </div>
</template>

<script>
import PostView from '@/components/blog/PostView.vue'

export default {
  name: 'BlogPostView',
  components: {
    PostView
  },
  props: {
    slug: {
      type: String,
      required: true
    }
  }
}
</script>

<style lang="scss" scoped>
.blog-post-view {
  margin-top: 2rem;
}
</style>
