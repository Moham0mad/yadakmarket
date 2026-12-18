# یدک‌مارکت

فروشگاه اینترنتی لوازم یدکی خودروهای ایرانی — زیرساخت تجارت الکترونیکی اصولی، بدون انبار اختصاصی با مدل مدیریت چند تأمین‌کننده.

## مستندات
- [معماری](docs/ARCHITECTURE.md)
- [ساختار دیتابیس](docs/DATABASE.md)
- [نقشه صفحات](docs/PAGES.md)
- [قرارداد API](docs/API.md)
- [اتصال به ترب](docs/TOROB.md)
- [راهنمای استقرار روی سرور](docs/DEPLOYMENT.md)

## ساختار پروژه
- `src/` — فرانت‌اند Next.js 14 (App Router، RTL، TypeScript)
- `backend/` — API پنل Laravel 13 (Modular Monolith) با PostgreSQL، Redis، Meilisearch

## اجرا — فرانت‌اند

```bash
npm install
npm run dev
```

## اجرا — بک‌اند

```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate:fresh --seed   # حالت محلی: SQLite؛ با Docker: PostgreSQL
php artisan test
```

با Docker Compose (کل استک: Nginx، PHP-FPM، PostgreSQL، Redis، Meilisearch):

```bash
cp backend/.env.example backend/.env   # POSTGRES_PASSWORD و MEILI_MASTER_KEY را تنظیم کنید
docker compose up -d --build
docker compose exec app php artisan migrate --seed
```

> قرارداد کامل نقاط پایانی در [docs/API.md](docs/API.md).

## فناوری‌ها
Next.js 14 (App Router) │ React 18 │ TypeScript │ Tailwind CSS (RTL) │ Vazirmatn │
Laravel 13 │ PostgreSQL 16 │ Redis │ Meilisearch │ Docker

> وضعیت: هر ۱۲ مرحله کامل — سئو و پل ترب (۱۰)، تست امنیت/عملکرد/UX (۱۱)، آماده‌سازی انتشار (۱۲). درگاه پرداخت واقعی پس از اخذ قرارداد درگاه متصل می‌شود. داده‌های نمایشی معیار واقعی قیمت و موجودی نیستند.

## استقرار تولید
```bash
docker compose -f docker-compose.prod.yml up -d --build
```
راهنمای کامل (HTTPS، بکاپ روزانه، لاگ، چک‌لیست امنیتی): [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

## سئو و ترب
- Meta تگ اختصاصی، Canonical، Open Graph، Schema.org (Product + BreadcrumbList) در صفحات محصول و دسته‌بندی
- `sitemap.xml` پویا و `robots.txt` (مسیرهای سبد خرید و پرداخت بلاک شده‌اند)
- فید محصولات ترب: `GET /api/torob/feed.xml|feed.csv?token=TOROB_FEED_TOKEN` — بدون توکن غیرفعال (503)؛ موجودی ناموجود در فید نمی‌رود و «قابل سفارش» به‌جای «موجود» ارسال می‌شود
- پل API ترب (`TorobConnector`) آماده پیاده‌سازی پس از دسترسی به مستندات رسمی پنل فروشندگان — جزئیات در [docs/TOROB.md](docs/TOROB.md)

## پنل مدیریت

آدرس: `http://localhost:8080/admin` — دسترسی فقط برای نقش‌های `admin` و `manager` (سطح دسترسی قابل تعریف با spatie/laravel-permission).

حساب پیش‌فرض (بلافاصله تغییر دهید): `admin@yadakmarket.local` / `change-me-now` — با متغیرهای محیطی `ADMIN_EMAIL` و `ADMIN_PASSWORD` قابل تغییر است.

بخش‌ها: محصولات، دسته‌بندی‌ها، برندها، خودروها (سازنده/مدل/سال/تیپ)، سفارش‌ها، تأمین‌کنندگان، کالاهای تأمین‌کنندگان، سفارش‌های خرید، گزارش فروش/سود/پرفروش‌ها.

فرمان زمان‌بندی‌شده ساعتی `suppliers:expire-inquiries` قطعات موجودی که استعلامشان از ۴۸ ساعت گذشته را به «قابل سفارش» برمی‌گرداند.
