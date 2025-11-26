# مدونتي - تطبيق مدونة باستخدام Vue.js و Go

تطبيق مدونة حديث ومتكامل تم تطويره باستخدام Vue.js 3 في الواجهة الأمامية و Go مع Gin Framework في الباك إند. التطبيق يدعم اللغة العربية بالكامل مع واجهة مستخدم جذابة وسهلة الاستخدام.

## المميزات

- نظام مستخدمين متكامل (تسجيل، دخول، خروج)
- إدارة الملفات الشخصية
- نظام أدوار (مستخدم عادي، مشرف)
- عرض المقالات مع نظام تصنيف ووسوم
- عرض تفاصيل المقال مع نظام تعليقات
- البحث في المقالات
- صفحة رئيسية جذابة مع مقالات مميزة
- صفحة "من نحن" مع معلومات عن فريق العمل
- صفحة "اتصل بنا" مع نموذج تواصل
- تصميم متجاوب يعمل على جميع الأجهزة
- دعم كامل للغة العربية واتجاه RTL
- واجهة برمجة تطبيقات RESTful

### الواجهة الأمامية (Frontend)

- Vue.js 3
- Vuex لإدارة الحالة
- Vue Router للتوجيه
- Bootstrap 5 للتصميم
- Sass لمعالجة الأنماط
- Axios للطلبات
- Prismjs لإبراز الكود
- Marked لمعالجة Markdown

### الباك إند (Backend)

- Go (Golang)
- Gin Framework
- GORM للتعامل مع قاعدة البيانات
- JWT للمصادقة
- SQLite كقاعدة بيانات (قابل للتغيير)

## المتطلبات

- Node.js 16+
- Go 1.18+
- npm أو yarn

## التثبيت والتشغيل

### الواجهة الأمامية (Frontend)

1. تثبيت الاعتماديات:
```bash
npm install
```

2. تشغيل خادم التطوير:
```bash
npm run serve
```

### الباك إند (Backend)

1. الانتقال إلى مجلد الباك إند:
```bash
cd backend
```

2. تثبيت الاعتماديات:
```bash
go mod tidy
```

3. تشغيل الخادم:
```bash
go run cmd/server/main.go
```

## هيكل المشروع

```
├── backend/           # الباك إند المكتوب بلغة Go
│   ├── cmd/
│   │   └── server/
│   │       └── main.go
│   ├── internal/
│   │   ├── auth/
│   │   ├── handlers/
│   │   ├── middleware/
│   │   └── models/
│   ├── pkg/
│   │   └── database/
│   ├── configs/
│   └── go.mod
├── src/
│   ├── assets/
│   │   └── styles/
│   │       └── main.scss
│   ├── components/
│   │   ├── auth/
│   │   │   ├── Login.vue
│   │   │   ├── Register.vue
│   │   │   ├── Profile.vue
│   │   │   └── AdminDashboard.vue
│   │   ├── blog/
│   │   │   ├── PostCard.vue
│   │   │   ├── PostList.vue
│   │   │   └── PostView.vue
│   │   └── layout/
│   │       ├── Footer.vue
│   │       └── HeaderAuth.vue
│   ├── router/
│   │   └── index.js
│   ├── services/
│   │   └── api.js
│   ├── store/
│   │   ├── modules/
│   │   │   └── auth.js
│   │   └── index.js
│   ├── utils/
│   │   └── direction.js
│   ├── views/
│   │   ├── AboutView.vue
│   │   ├── BlogPostView.vue
│   │   ├── BlogView.vue
│   │   ├── CategoryView.vue
│   │   ├── ContactView.vue
│   │   ├── HomeView.vue
│   │   └── NotFoundView.vue
│   ├── App.vue
│   └── main.js
├── public/          # ملفات عامة
└── package.json     # إعدادات المشروع
```

## النشر

يمكن نشر التطبيق على أي خدمة استضافة مواقع ثابتة مثل:

- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting

بعد بناء التطبيق باستخدام `npm run build`، يمكنك رفع مجلد `dist` إلى خدمة الاستضافة المختارة.

## المساهمة

يمكنك المساهمة في تطوير المشروع من خلال:

1. عمل Fork للمشروع
2. إنشاء فرع جديد (`git checkout -b feature/AmazingFeature`)
3. إجراء التغييرات المطلوبة
4. رفع التغييرات (`git commit -m 'Add some AmazingFeature'`)
5. دفع الفرع (`git push origin feature/AmazingFeature`)
6. إنشاء طلب سحب (Pull Request)

## الترخيص

هذا المشروع مرخص تحت ترخيص MIT.
