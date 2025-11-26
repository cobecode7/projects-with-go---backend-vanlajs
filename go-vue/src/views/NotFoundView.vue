<template>
  <div class="not-found-view">
    <div class="container text-center">
      <div class="error-content">
        <h1 class="display-1 fw-bold text-primary">404</h1>
        <h2 class="mb-4">عذراً، الصفحة التي تبحث عنها غير موجودة</h2>
        <p class="lead mb-5">
          يبدو أنك ضللت طريقك! الصفحة التي تبحث عنها قد تكون قد تم نقلها أو حذفها أو لم تكن موجودة من الأساس.
        </p>

        <div class="error-actions">
          <router-link to="/" class="btn btn-primary btn-lg me-3">
            <i class="fas fa-home"></i> العودة للرئيسية
          </router-link>

          <button @click="goBack" class="btn btn-outline-secondary btn-lg">
            <i class="fas fa-arrow-right"></i> العودة للخلف
          </button>
        </div>

        <div class="error-image mt-5">
          <img src="https://picsum.photos/seed/404-error/600/400.jpg" alt="خطأ 404" class="img-fluid rounded">
        </div>

        <div class="search-section mt-5">
          <h3>هل تبحث عن شيء معين؟</h3>
          <form @submit.prevent="search" class="row justify-content-center mt-3">
            <div class="col-md-8">
              <div class="input-group">
                <input type="text" class="form-control form-control-lg" placeholder="ابحث في الموقع..." v-model="searchQuery">
                <button class="btn btn-primary" type="submit">
                  <i class="fas fa-search"></i> بحث
                </button>
              </div>
            </div>
          </form>
        </div>

        <div class="popular-links mt-5">
          <h3>روابط شائعة</h3>
          <div class="row mt-3">
            <div class="col-md-4 mb-3">
              <router-link to="/" class="btn btn-outline-primary w-100">
                <i class="fas fa-home"></i> الرئيسية
              </router-link>
            </div>
            <div class="col-md-4 mb-3">
              <router-link to="/blog" class="btn btn-outline-primary w-100">
                <i class="fas fa-blog"></i> المدونة
              </router-link>
            </div>
            <div class="col-md-4 mb-3">
              <router-link to="/about" class="btn btn-outline-primary w-100">
                <i class="fas fa-info-circle"></i> من نحن
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFoundView',
  data() {
    return {
      searchQuery: ''
    }
  },
  methods: {
    goBack() {
      this.$router.go(-1)
    },
    search() {
      if (this.searchQuery.trim()) {
        this.$router.push({ 
          name: 'blog', 
          query: { search: this.searchQuery } 
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.not-found-view {
  padding: 4rem 0;
}

.display-1 {
  font-size: 8rem;
}

.error-actions {
  margin: 2rem 0;
}

.error-image img {
  max-width: 600px;
}

.search-section {
  max-width: 600px;
  margin: 0 auto;
}

.popular-links {
  max-width: 600px;
  margin: 0 auto;
}
</style>
