<template>
  <div class="card mb-4 post-card">
    <img :src="post.image" class="card-img-top" :alt="post.title">
    <div class="card-body">
      <div class="post-meta mb-2">
        <span class="badge bg-primary me-1">
          <router-link :to="'/category/' + post.category.slug" class="text-white">
            {{ post.category.name }}
          </router-link>
        </span>
        <small class="text-muted">
          <i class="far fa-calendar"></i> {{ formatDate(post.date) }}
        </small>
      </div>

      <h5 class="card-title">
        <router-link :to="'/blog/' + post.slug" class="text-decoration-none text-dark">
          {{ post.title }}
        </router-link>
      </h5>

      <p class="card-text">{{ post.excerpt }}</p>

      <div class="d-flex justify-content-between align-items-center">
        <div class="post-tags">
          <router-link 
            v-for="tag in post.tags" 
            :key="tag.id"
            :to="'/tag/' + tag.slug"
            class="badge bg-secondary me-1 text-white"
          >
            #{{ tag.name }}
          </router-link>
        </div>

        <router-link :to="'/blog/' + post.slug" class="btn btn-outline-primary btn-sm">
          قراءة المزيد
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PostCard',
  props: {
    post: {
      type: Object,
      required: true
    }
  },
  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' }
      return new Date(dateString).toLocaleDateString('ar-SA', options)
    }
  }
}
</script>

<style lang="scss" scoped>
.post-card {
  transition: transform 0.3s, box-shadow 0.3s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }

  .card-img-top {
    height: 200px;
    object-fit: cover;
  }
}

.badge {
  font-size: 0.75rem;
}
</style>
