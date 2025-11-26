<template>
  <footer class="footer bg-dark text-light py-4 mt-5">
    <div class="container">
      <div class="row">
        <div class="col-md-4 mb-4">
          <h5>عن المدونة</h5>
          <p>مدونتي هي منصة لمشاركة المعرفة والخبرات في مجالات التكنولوجيا والبرمجة والتصميم.</p>
          <div class="social-links">
            <a href="#" class="text-light me-2"><i class="fab fa-facebook-f"></i></a>
            <a href="#" class="text-light me-2"><i class="fab fa-twitter"></i></a>
            <a href="#" class="text-light me-2"><i class="fab fa-instagram"></i></a>
            <a href="#" class="text-light me-2"><i class="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        <div class="col-md-4 mb-4">
          <h5>روابط سريعة</h5>
          <ul class="list-unstyled">
            <li><router-link to="/" class="text-light">الرئيسية</router-link></li>
            <li><router-link to="/blog" class="text-light">المدونة</router-link></li>
            <li><router-link to="/about" class="text-light">من نحن</router-link></li>
            <li><router-link to="/contact" class="text-light">اتصل بنا</router-link></li>
          </ul>
        </div>

        <div class="col-md-4 mb-4">
          <h5>النشرة البريدية</h5>
          <p>اشترك في نشرتنا البريدية للحصول على أحدث المقالات والأخبار.</p>
          <form @submit.prevent="subscribe">
            <div class="input-group mb-3">
              <input type="email" class="form-control" placeholder="بريدك الإلكتروني" v-model="email">
              <button class="btn btn-primary" type="submit">اشتراك</button>
            </div>
          </form>
        </div>
      </div>

      <hr class="my-4 bg-light">

      <div class="text-center">
        <p>&copy; {{ currentYear }} مدونتي. جميع الحقوق محفوظة.</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      email: ''
    }
  },
  computed: {
    currentYear() {
      return new Date().getFullYear()
    }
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
.footer {
  margin-top: auto;
}

.social-links a {
  font-size: 1.2rem;
  transition: color 0.3s;

  &:hover {
    color: #0d6efd !important;
  }
}

a {
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}
</style>
