<template>
  <div class="home-view">
    <!-- قسم البطل -->
    <section class="hero-section bg-primary text-white py-5 mb-5">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6">
            <h1 class="display-4 fw-bold mb-4">مرحباً بك في مدونتي</h1>
            <p class="lead mb-4">اكتشف أحدث المقالات والمعلومات في مجالات التكنولوجيا والبرمجة والتصميم.</p>
            <router-link to="/blog" class="btn btn-light btn-lg">تصفح المدونة</router-link>
          </div>
          <div class="col-lg-6">
            <img src="https://picsum.photos/seed/blog-hero/600/400.jpg" alt="مدونتي" class="img-fluid rounded">
          </div>
        </div>
      </div>
    </section>

    <!-- قسم المقالات المميزة -->
    <section class="featured-posts py-5">
      <div class="container">
        <h2 class="text-center mb-5">مقالات مميزة</h2>

        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">جاري التحميل...</span>
          </div>
        </div>

        <div v-else-if="featuredPosts.length > 0" class="row">
          <div v-for="post in featuredPosts" :key="post.id" class="col-lg-4 col-md-6 mb-4">
            <PostCard :post="post" />
          </div>
        </div>

        <div v-else class="alert alert-info text-center">
          لا توجد مقالات مميزة حالياً.
        </div>
      </div>
    </section>

    <!-- قسم الفئات -->
    <section class="categories-section py-5 bg-light">
      <div class="container">
        <h2 class="text-center mb-5">الفئات</h2>

        <div v-if="categories.length > 0" class="row">
          <div v-for="category in categories" :key="category.id" class="col-lg-4 col-md-6 mb-4">
            <div class="card h-100">
              <div class="card-body">
                <h5 class="card-title">
                  <router-link :to="'/category/' + category.slug" class="text-decoration-none">
                    {{ category.name }}
                  </router-link>
                </h5>
                <p class="card-text">{{ category.count }} مقال</p>
              </div>
              <div class="card-footer bg-transparent border-top-0">
                <router-link :to="'/category/' + category.slug" class="btn btn-outline-primary">
                  عرض المقالات
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="alert alert-info text-center">
          لا توجد فئات حالياً.
        </div>
      </div>
    </section>

    <!-- قسم الاشتراك في النشرة البريدية -->
    <section class="newsletter-section py-5">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-8 text-center">
            <h2 class="mb-4">اشترك في نشرتنا البريدية</h2>
            <p class="lead mb-4">احصل على أحدث المقالات والمعلومات مباشرة في بريدك الإلكتروني.</p>

            <form @submit.prevent="subscribe" class="row g-3 justify-content-center">
              <div class="col-md-8">
                <input type="email" class="form-control form-control-lg" placeholder="بريدك الإلكتروني" v-model="email" required>
              </div>
              <div class="col-md-4">
                <button type="submit" class="btn btn-primary btn-lg w-100">اشتراك</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import PostCard from '@/components/blog/PostCard.vue'

export default {
  name: 'HomeView',
  components: {
    PostCard
  },
  data() {
    return {
      email: ''
    }
  },
  computed: {
    ...mapState(['posts', 'categories', 'loading']),

    featuredPosts() {
      // عرض أول 3 مقالات كمقالات مميزة
      return this.posts.slice(0, 3)
    }
  },
  created() {
    this.$store.dispatch('fetchPosts')
    this.$store.dispatch('fetchCategories')
  },
  methods: {
    subscribe() {
      // في تطبيق حقيقي، ستقوم بإرسال البريد الإلكتروني إلى الخادم
      alert(`شكراً لاشتراكك في نشرتنا البريدية باستخدام: ${this.email}`)
      this.email = ''
    }
  }
}
</script>

<style lang="scss" scoped>
.hero-section {
  margin-top: -2rem;
  padding-top: calc(2rem + 60px);
}

.featured-posts {
  .card {
    transition: transform 0.3s, box-shadow 0.3s;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
    }
  }
}

.categories-section {
  .card {
    transition: transform 0.3s;

    &:hover {
      transform: translateY(-5px);
    }
  }
}

.newsletter-section {
  background-color: #f8f9fa;
}
</style>
