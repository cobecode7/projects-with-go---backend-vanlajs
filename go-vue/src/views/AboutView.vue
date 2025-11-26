<template>
  <div class="about-view">
    <div class="container">
      <div class="row">
        <div class="col-lg-8 mx-auto">
          <h1 class="mb-4">من نحن</h1>

          <div class="about-content">
            <p class="lead">
              مرحباً بك في مدونتي! منصة تهدف إلى مشاركة المعرفة والخبرات في مجالات التكنولوجيا والبرمجة والتصميم.
            </p>

            <p>
              بدأت هذه المدونة كوسيلة لتوثيق رحلتي في عالم تطوير الويب والتصميم، وتطورت لتصبح مصدراً للمعلومات القيمة للمطورين والمصممين في جميع مستويات الخبرة.
            </p>

            <h2 class="mt-4 mb-3">رؤيتنا</h2>
            <p>
              نسعى إلى أن نكون مصدراً موثوقاً للمعلومات التقنية والتصميمية، مع التركيز على تقديم محتوى عالي الجودة وسهل الفهم، يساعد القراء على تطوير مهاراتهم والبقاء على اطلاع بآخر التطورات في مجالهم.
            </p>

            <h2 class="mt-4 mb-3">ماذا نقدم</h2>
            <ul>
              <li>مقالات تعليمية في مجالات البرمجة وتطوير الويب</li>
              <li>دروس وأدلة عملية لتطوير المهارات التقنية</li>
              <li>نصائح وأفضل الممارسات في عالم التصميم</li>
              <li>مراجعات للأدوات والتقنيات الحديثة</li>
              <li>مصادر وموارد تعليمية للمطورين والمصممين</li>
            </ul>

            <h2 class="mt-4 mb-3">فريق العمل</h2>
            <div class="row team-members">
              <div class="col-md-6 mb-4">
                <div class="card">
                  <img src="https://picsum.photos/seed/author1/300/300.jpg" class="card-img-top" alt="أحمد محمد">
                  <div class="card-body">
                    <h5 class="card-title">أحمد محمد</h5>
                    <p class="card-text">مطور ويب متخصص في Vue.js و JavaScript. لديه خبرة تزيد عن 5 سنوات في تطوير تطبيقات الويب الحديثة.</p>
                    <div class="social-links">
                      <a href="#" class="me-2"><i class="fab fa-twitter"></i></a>
                      <a href="#" class="me-2"><i class="fab fa-linkedin"></i></a>
                      <a href="#" class="me-2"><i class="fab fa-github"></i></a>
                    </div>
                  </div>
                </div>
              </div>

              <div class="col-md-6 mb-4">
                <div class="card">
                  <img src="https://picsum.photos/seed/author2/300/300.jpg" class="card-img-top" alt="سارة أحمد">
                  <div class="card-body">
                    <h5 class="card-title">سارة أحمد</h5>
                    <p class="card-text">مصممة واجهة ومستخدم (UI/UX) متخصصة في تصميم تجارب المستخدم الرقمية. شغوفة بتصميم واجهات سهلة الاستخدام وجذابة.</p>
                    <div class="social-links">
                      <a href="#" class="me-2"><i class="fab fa-twitter"></i></a>
                      <a href="#" class="me-2"><i class="fab fa-linkedin"></i></a>
                      <a href="#" class="me-2"><i class="fab fa-dribbble"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h2 class="mt-4 mb-3">تواصل معنا</h2>
            <p>
              نحن دائماً سعداء بالتواصل مع قرائنا ومتابعينا. إذا كان لديك أي استفسار أو اقتراح، فلا تتردد في التواصل معنا عبر صفحة <router-link to="/contact">اتصل بنا</router-link>.
            </p>

            <p>
              شكراً لزيارتك مدونتي، ونتمنى أن تجد المحتوى مفيداً ومثيراً للاهتمام!
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutView'
}
</script>

<style lang="scss" scoped>
.about-view {
  margin-top: 2rem;
}

.about-content {
  line-height: 1.8;

  h2 {
    font-weight: bold;
    color: #0d6efd;
  }

  ul {
    padding-right: 20px;

    li {
      margin-bottom: 0.5rem;
    }
  }
}

.team-members {
  .card {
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

  .social-links {
    font-size: 1.2rem;

    a {
      color: #6c757d;
      transition: color 0.3s;

      &:hover {
        color: #0d6efd;
      }
    }
  }
}
</style>
