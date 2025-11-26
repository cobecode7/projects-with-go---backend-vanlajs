<template>
  <div class="contact-view">
    <div class="container">
      <h1 class="mb-4">اتصل بنا</h1>

      <div class="row">
        <div class="col-lg-8">
          <div class="contact-form">
            <h2 class="mb-4">أرسل لنا رسالة</h2>

            <form @submit.prevent="submitForm">
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="name" class="form-label">الاسم *</label>
                  <input type="text" class="form-control" id="name" v-model="form.name" required>
                </div>

                <div class="col-md-6 mb-3">
                  <label for="email" class="form-label">البريد الإلكتروني *</label>
                  <input type="email" class="form-control" id="email" v-model="form.email" required>
                </div>
              </div>

              <div class="mb-3">
                <label for="subject" class="form-label">الموضوع *</label>
                <input type="text" class="form-control" id="subject" v-model="form.subject" required>
              </div>

              <div class="mb-3">
                <label for="message" class="form-label">الرسالة *</label>
                <textarea class="form-control" id="message" rows="5" v-model="form.message" required></textarea>
              </div>

              <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
                <span v-if="isSubmitting">
                  <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  جاري الإرسال...
                </span>
                <span v-else>إرسال الرسالة</span>
              </button>
            </form>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="contact-info">
            <h2 class="mb-4">معلومات التواصل</h2>

            <div class="info-item mb-4">
              <h5><i class="fas fa-map-marker-alt"></i> العنوان</h5>
              <p>شارع الملك فهد، حي النخيل<br>الرياض، المملكة العربية السعودية</p>
            </div>

            <div class="info-item mb-4">
              <h5><i class="fas fa-phone"></i> الهاتف</h5>
              <p dir="ltr">+966 50 123 4567</p>
            </div>

            <div class="info-item mb-4">
              <h5><i class="fas fa-envelope"></i> البريد الإلكتروني</h5>
              <p>info@myblog.com</p>
            </div>

            <div class="info-item mb-4">
              <h5><i class="fas fa-clock"></i> ساعات العمل</h5>
              <p>الأحد - الخميس: 9:00 ص - 5:00 م<br>الجمعة - السبت: مغلق</p>
            </div>

            <div class="social-links">
              <h5>تابعنا على</h5>
              <div class="d-flex">
                <a href="#" class="me-3"><i class="fab fa-facebook fa-2x"></i></a>
                <a href="#" class="me-3"><i class="fab fa-twitter fa-2x"></i></a>
                <a href="#" class="me-3"><i class="fab fa-instagram fa-2x"></i></a>
                <a href="#" class="me-3"><i class="fab fa-linkedin fa-2x"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- قسم الخريطة -->
      <div class="map-section mt-5">
        <h2 class="mb-4">موقعنا على الخريطة</h2>
        <div class="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3632.4678749284656!2d46.721889915018!3d24.71355228411778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwNDInODEuNyTiAxNsKwNDMnMjIuNCJF!5e0!3m2!1sen!2ssa!4v1625045789211!5m2!1sen!2ssa" 
            width="100%" 
            height="450" 
            style="border:0;" 
            allowfullscreen="" 
            loading="lazy">
          </iframe>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactView',
  data() {
    return {
      form: {
        name: '',
        email: '',
        subject: '',
        message: ''
      },
      isSubmitting: false
    }
  },
  methods: {
    submitForm() {
      this.isSubmitting = true

      // في تطبيق حقيقي، ستقوم بإرسال البيانات إلى الخادم
      setTimeout(() => {
        this.isSubmitting = false
        alert('تم إرسال رسالتك بنجاح! سنتواصل معك في أقرب وقت ممكن.')

        // إعادة تعيين النموذج
        this.form = {
          name: '',
          email: '',
          subject: '',
          message: ''
        }
      }, 1500)
    }
  }
}
</script>

<style lang="scss" scoped>
.contact-view {
  margin-top: 2rem;
}

.contact-form {
  background-color: #f9f9f9;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.contact-info {
  .info-item {
    padding-bottom: 1rem;
    border-bottom: 1px solid #eee;

    h5 {
      color: #0d6efd;
      margin-bottom: 0.5rem;

      i {
        margin-left: 0.5rem;
      }
    }
  }

  .social-links {
    a {
      color: #6c757d;
      transition: color 0.3s;

      &:hover {
        color: #0d6efd;
      }
    }
  }
}

.map-container {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}
</style>
