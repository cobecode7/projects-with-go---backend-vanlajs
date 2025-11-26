
# Vue Blog Backend API

هذا هو الباك إند لمشروع مدونة Vue، تم تطويره باستخدام Go مع Gin Framework.

## الميزات

- نظام مصادقة المستخدمين (تسجيل، دخول، خروج)
- إدارة ملفات تعريف المستخدمين
- نظام الأدوار (مستخدم عادي، مشرف)
- واجهة برمجة تطبيقات RESTful
- قاعدة بيانات SQLite (قابلة للتغيير)

## المتطلبات

- Go 1.18 أو أحدث

## التثبيت والتشغيل

1. تثبيت الاعتماديات:
```bash
go mod tidy
```

2. تشغيل الخادم:
```bash
go run cmd/server/main.go
```

## نقاط النهاية (API Endpoints)

### المسارات العامة (Public Routes)

- `POST /api/v1/register` - تسجيل مستخدم جديد
- `POST /api/v1/login` - تسجيل الدخول

### المسارات المحمية (Protected Routes)

- `GET /api/v1/profile` - الحصول على ملف تعريف المستخدم
- `PUT /api/v1/profile` - تحديث ملف تعريف المستخدم
- `PUT /api/v1/change-password` - تغيير كلمة المرور

### مسارات المشرف (Admin Routes)

- `GET /api/v1/admin/users` - الحصول على جميع المستخدمين
- `PUT /api/v1/admin/users/:id` - تحديث حالة المستخدم

## مثال على استخدام الـ API

### تسجيل مستخدم جديد

```bash
curl -X POST http://localhost:8081/api/v1/register   -H "Content-Type: application/json"   -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### تسجيل الدخول

```bash
curl -X POST http://localhost:8081/api/v1/login   -H "Content-Type: application/json"   -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### الحصول على ملف تعريف المستخدم

```bash
curl -X GET http://localhost:8081/api/v1/profile   -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## الإعدادات

يمكنك تعديل الإعدادات في ملف `.env`:

```
# Server Configuration
PORT=8081
HOST=localhost

# Database Configuration
DB_TYPE=sqlite
DB_NAME=./app.db

# JWT Configuration
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=24h

# CORS Configuration
CORS_ORIGINS=http://localhost:8080
```
