# GoCommerce - متجر إلكتروني احترافي

GoCommerce هو متجر إلكتروني احترافي مكتوب باستخدام Go في الخلفية وVanilla JavaScript في الواجهة الأمامية.

## الميزات

- تسجيل المستخدمين وتسجيل الدخول
- عرض المنتجات والبحث فيها
- إدارة السلة والطلبات
- ملف شخصي للمستخدمين
- تصميم متجاوب يعمل على جميع الأجهزة

## المتطلبات

- Go 1.20 أو أحدث
- PostgreSQL
- Redis (اختياري)

## التثبيت

1. استنساخ المستودع:
```bash
git clone https://github.com/yourusername/go-sqlx-vanilla.git
cd go-sqlx-vanilla
```

2. نسخ ملف المتغيرات البيئية:
```bash
cp .env.example .env
```

3. تعديل ملف `.env` بمعلومات قاعدة البيانات والإعدادات الأخرى.

4. تثبيت الاعتماديات:
```bash
make deps
```

5. تشغيل ترحيل قاعدة البيانات:
```bash
make migrate
```

6. تشغيل الخادم:
```bash
make run
```

## الواجهة الأمامية

الواجهة الأمامية موجودة في مجلد `frontend` وتستخدم HTML وCSS وVanilla JavaScript.

### الهيكل

- `index.html` - الصفحة الرئيسية
- `products.html` - صفحة المنتجات
- `product.html` - صفحة تفاصيل المنتج
- `cart.html` - صفحة السلة
- `orders.html` - صفحة الطلبات
- `profile.html` - صفحة الملف الشخصي
- `login.html` - صفحة تسجيل الدخول
- `register.html` - صفحة إنشاء حساب جديد

## الخلفية

الخلفية مكتوبة باستخدام Go و sqlx للتعامل مع قاعدة البيانات.

### الهيكل

- `cmd/` - نقاط الدخول للتطبيق
- `config/` - إعدادات التطبيق
- `handlers/` - معالجات الطلبات
- `middleware/` - البرمجيات الوسيطة
- `models/` - نماذج البيانات
- `services/` - خدمات الأعمال
- `utils/` - أدوات مساعدة

## الـ API

RESTful API للتعامل مع الموارد:
- `/api/auth` - المصادقة
- `/api/users` - المستخدمين
- `/api/products` - المنتجات
- `/api/cart` - السلة
- `/api/orders` - الطلبات

## المساهمات

يتم الترحيب بالمساهمات. يرجى فتح issue أو تقديم pull request.

## الرخصة

MIT License
