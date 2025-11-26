<template>
  <div class="post-list">
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">جاري التحميل...</span>
      </div>
    </div>

    <div v-else-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <div v-else-if="filteredPosts.length === 0" class="alert alert-info">
      لا توجد مقالات مطابقة لمعايير البحث.
    </div>

    <div v-else>
      <div class="row">
        <div class="col-lg-8">
          <PostCard v-for="post in paginatedPosts" :key="post.id" :post="post" />

          <nav v-if="totalPages > 1" aria-label="Page navigation">
            <ul class="pagination justify-content-center">
              <li class="page-item" :class="{ disabled: currentPage === 1 }">
                <a class="page-link" href="#" @click.prevent="changePage(currentPage - 1)">
                  السابق
                </a>
              </li>

              <li v-for="page in totalPages" :key="page" class="page-item" :class="{ active: page === currentPage }">
                <a class="page-link" href="#" @click.prevent="changePage(page)">{{ page }}</a>
              </li>

              <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                <a class="page-link" href="#" @click.prevent="changePage(currentPage + 1)">
                  التالي
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div class="col-lg-4">
          <div class="sidebar">
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0">الفئات</h5>
              </div>
              <div class="card-body">
                <ul class="list-group list-group-flush">
                  <li v-for="category in categories" :key="category.id" class="list-group-item d-flex justify-content-between align-items-center">
                    <router-link :to="'/category/' + category.slug">
                      {{ category.name }}
                    </router-link>
                    <span class="badge bg-primary rounded-pill">{{ category.count }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0">الوسوم</h5>
              </div>
              <div class="card-body">
                <div class="d-flex flex-wrap">
                  <router-link 
                    v-for="tag in tags" 
                    :key="tag.id"
                    :to="'/tag/' + tag.slug"
                    class="badge bg-secondary m-1"
                  >
                    #{{ tag.name }} ({{ tag.count }})
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import PostCard from './PostCard.vue'

export default {
  name: 'PostList',
  components: {
    PostCard
  },
  data() {
    return {
      currentPage: 1,
      postsPerPage: 6
    }
  },
  computed: {
    ...mapState(['posts', 'categories', 'tags', 'loading', 'error']),
    ...mapGetters(['getPostsByCategory', 'getPostsByTag']),

    filteredPosts() {
      let result = this.posts

      // فلترة حسب الفئة
      if (this.$route.params.slug && this.$route.name === 'category') {
        result = this.getPostsByCategory(this.$route.params.slug)
      }

      // فلترة حسب الوسم
      if (this.$route.params.slug && this.$route.name === 'tag') {
        result = this.getPostsByTag(this.$route.params.slug)
      }

      // فلترة حسب البحث
      if (this.$route.query.search) {
        const searchQuery = this.$route.query.search.toLowerCase()
        result = result.filter(post => 
          post.title.toLowerCase().includes(searchQuery) ||
          post.excerpt.toLowerCase().includes(searchQuery) ||
          post.content.toLowerCase().includes(searchQuery)
        )
      }

      return result
    },

    totalPages() {
      return Math.ceil(this.filteredPosts.length / this.postsPerPage)
    },

    paginatedPosts() {
      const start = (this.currentPage - 1) * this.postsPerPage
      const end = start + this.postsPerPage
      return this.filteredPosts.slice(start, end)
    }
  },
  created() {
    this.$store.dispatch('fetchPosts')
    this.$store.dispatch('fetchCategories')
    this.$store.dispatch('fetchTags')

    // إعادة تعيين الصفحة عند تغيير المسار
    this.$watch(
      () => this.$route,
      () => {
        this.currentPage = 1
      }
    )
  },
  methods: {
    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page

        // التمرير إلى الأعلى عند تغيير الصفحة
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.post-list {
  margin-top: 2rem;
}

.pagination {
  margin-top: 2rem;
}

.sidebar {
  position: sticky;
  top: 20px;
}

.badge {
  font-size: 0.8rem;
}
</style>
