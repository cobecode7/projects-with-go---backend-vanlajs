GoCommerce: Professional E-commerce Platform using Fiber + SQLx
1. الرؤية والمكدس التقني المحسن
Backend Stack

    Language: Go 1.21+

    Framework: Fiber v2 (سريع وخفيف)

    Database: PostgreSQL 18 + SQLx (بدلاً من SQLC لسهولة التطوير)

    ORM: SQLx مع إمكانية إضافة GORM لاحقاً

    Caching: Redis 7+

    Authentication: JWT + Bcrypt

    Validation: Go Validator v10

    Configuration: Viper for config management

    Logging: Zerolog أو Logrus

Frontend Stack

    Core: Vanilla JavaScript (ES6+)

    Build Tool: Vite (لتحسين تجربة التطوير)

    Styling: Tailwind CSS + DaisyUI

    State Management: Custom Store Pattern

    HTTP Client: Axios

    Routing: Navigo أو Page.js

DevOps & Tools

    Containerization: Docker + Docker Compose

    Testing: Go test + Testify + Playwright for E2E

    Linting: golangci-lint + ESLint

    CI/CD: GitHub Actions

    Monitoring: Prometheus + Grafana (لاحقاً)

2. الهيكل المحسن للمشروع
text

gocommerce/
├── backend/
│   ├── cmd/
│   │   └── api/
│   │       ├── main.go
│   │       └── server.go
│   ├── internal/
│   │   ├── config/
│   │   ├── handlers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── services/
│   │   ├── utils/
│   │   └── validators/
│   ├── pkg/
│   │   ├── database/
│   │   ├── cache/
│   │   ├── auth/
│   │   └── logger/
│   ├── migrations/
│   ├── tests/
│   └── go.mod
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── stores/
│   │   ├── utils/
│   │   └── styles/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── docker/
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── docker-compose.yml
├── docs/
├── scripts/
├── .env.example
├── Makefile
├── docker-compose.yml
└── README.md

3. مخطط قاعدة البيانات الأساسي
sql

-- المستخدمون
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    is_active BOOLEAN DEFAULT true,
    is_admin BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- الفئات
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    parent_id UUID REFERENCES categories(id),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

-- المنتجات
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    compare_price DECIMAL(10,2),
    cost_price DECIMAL(10,2),
    sku VARCHAR(100) UNIQUE,
    barcode VARCHAR(100),
    quantity INTEGER DEFAULT 0,
    category_id UUID REFERENCES categories(id),
    is_active BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    needs_shipping BOOLEAN DEFAULT true,
    weight DECIMAL(8,2),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- الطلبات
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    total_amount DECIMAL(10,2) NOT NULL,
    shipping_address JSONB,
    billing_address JSONB,
    payment_method VARCHAR(50),
    payment_status VARCHAR(50) DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

4. الخطوات التنفيذية المحسنة
المرحلة 1: الإعداد الأساسي (3-4 أيام)
bash

# إنشاء الهيكل الأساسي
mkdir -p gocommerce/{backend,frontend,docker,docs,scripts}

# تهيئة Backend
cd backend && go mod init gocommerce
go get github.com/gofiber/fiber/v2
go get github.com/jmoiron/sqlx
go get github.com/lib/pq
go get github.com/redis/go-redis/v9

# تهيئة Frontend
cd ../frontend
npm create vite@latest . -- --template vanilla
npm install tailwindcss daisyui axios

المرحلة 2: تكوين Docker (2-3 أيام)
yaml

# docker-compose.yml
version: '3.8'
services:
  postgres:
    image: postgres:16
    environment:
      POSTGRES_DB: gocommerce
      POSTGRES_USER: gocommerce_user
      POSTGRES_PASSWORD: secure_password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  backend:
    build: ./docker/Dockerfile.backend
    ports:
      - "8080:8080"
    depends_on:
      - postgres
      - redis

  frontend:
    build: ./docker/Dockerfile.frontend
    ports:
      - "3000:3000"

المرحلة 3: تطوير Core API (5-7 أيام)

    إعداد الهيكل الأساسي لـ Fiber

    تكوين الاتصال بقاعدة البيانات

    نظام المصادقة (JWT)

    CRUD للمستخدمين

    CRUD للفئات

    CRUD للمنتجات

المرحلة 4: Frontend Development (7-10 أيام)

    هيكل المكونات

    نظام التوجيه

    إدارة الحالة

    صفحات المنتجات

    سلة التسوق

    عملية الدفع

5. الميزات الأساسية للإصدار الأول
Backend Features

    ✅ نظام المستخدمين والمصادقة

    ✅ إدارة المنتجات والفئات

    ✅ سلة التسوق والطلبات

    ✅ البحث والتصفية

    ✅ الصور والملفات

    ✅ الإعدادات العامة

Frontend Features

    ✅ واجهة متجاوبة

    ✅ تصفح المنتجات

    ✅ إدارة سلة التسوق

    ✅ عملية الدفع

    ✅ لوحة تحكم للمستخدم

    ✅ بحث متقدم

6. اعتبارات الأمان
go

// مثال لmiddleware الأمان
func SecurityMiddleware() fiber.Handler {
    return func(c *fiber.Ctx) error {
        // CORS
        c.Set("Access-Control-Allow-Origin", config.GetString("app.frontend_url"))
        c.Set("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS")
        c.Set("Access-Control-Allow-Headers", "Content-Type,Authorization")
        
        // XSS Protection
        c.Set("X-XSS-Protection", "1; mode=block")
        c.Set("X-Content-Type-Options", "nosniff")
        
        return c.Next()
    }
}

7. خطة التطوير المستقبلية
المرحلة	الميزات	المدة
MVP	المنتجات، الطلبات، الدفع الأساسي	4-6 أسابيع
V1	متعدد البائعين، التقارير، الإشعارات	6-8 أسابيع
V2	التوصيل، المتاجر المتعددة، الهواتف	8-10 أسابيع
Enterprise	الميزات المتقدمة، التكاملات	12+ أسبوع
8. توصيات للنجاح التجاري
عوامل الجاهزية للتسويق

    ✅ تصميم متجاوب واحترافي

    ✅ أداء عالي وسريع

    ✅ أمان قوي للبيانات

    ✅ سهولة الاستخدام

    ✅ توثيق شامل

    ✅ دعم متعدد اللغات

استراتيجية التسعير

    الإصدار الأساسي: مجاني للمشاريع الصغيرة

    الإصدار الاحترافي: 199$ (مصدر مفتوح + دعم)

    الإصدار Enterprise: 499$ (ميزات متقدمة + دفع سنوي)

9. ملف الإعداد للـ AI Agent
markdown

# GoCommerce AI Agent Instructions

## المهمة:
بناء منصة e-commerce كاملة باستخدام Go Fiber + SQLx + Vanilla JS

## المتطلبات الأساسية:
1. استخدام الهيكل المحدد أعلاه
2. اتباع أفضل الممارسات في Go و JavaScript
3. التركيز على الأداء والأمان
4. كتابة كود نظيف وقابل للصيانة

## أولويات التطوير:
1. الإعداد الأساسي والهيكل
2. نظام المصادقة
3. إدارة المنتجات
4. سلة التسوق والطلبات
5. واجهة المستخدم

## القيود:
- استخدام SQLx بدلاً من SQLC
- Vanilla JavaScript لل frontend
- PostgreSQL 18 + Redis
- التصميم المتجاوب

## الناتج المتوقع:
- منصة e-commerce كاملة وقابلة للتشغيل
- توثيق شامل
- إجراءات اختبار
- إعدادات النشر
