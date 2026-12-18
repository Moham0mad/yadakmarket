# قرارداد API (نسخه ۰.۱)

پایه: `http://localhost:8080/api` — همه پاسخ‌ها JSON هستند. خطاها با ساختار استاندارد Laravel validation (کلید `errors`) برمی‌گردند.

## احراز هویت (OTP)

| متد | مسیر | بدنه | پاسخ |
|---|---|---|---|
| POST | `/auth/otp/request` | `{ "mobile": "09xxxxxxxxx" }` | پیام ارسال کد — محدودیت ۵ درخواست در دقیقه |
| POST | `/auth/otp/verify` | `{ "mobile", "code" }` | `{ token, user }` — توکن Sanctum |

در محیط توسعه کد OTP در لاگ سرور ثبت می‌شود؛ سرویس واقعی SMS در مرحله انتشار متصل می‌شود.

## کاتالوگ و خودرو

| متد | مسیر | توضیح |
|---|---|---|
| GET | `/vehicle-tree` | سازنده ← مدل ← سال‌ها ← تیپ‌ها |
| GET | `/categories` | دسته‌بندی‌های فعال |
| GET | `/products` | فیلترها: `category` (اسلاگ)، `brand[]` (اسلاگ)، `vehicle_model`، `vehicle_year`، `vehicle_trim`، `stock` (confirmed/on_request)، `min_price`، `max_price`، `sort` (cheapest/expensive/bestselling/newest)، `per_page` |
| GET | `/products/{slug}` | جزئیات + مشخصات فنی + خودروهای سازگار با منبع (کاتالوگ/تأیید تأمین‌کننده) + مرتبط‌ها |

سازگاری فقط از جدول `product_vehicle_compatibility` خوانده می‌شود.

## سبد خرید (بدون ورود)

توکن سبد از پاسخ اولین درخواست برمی‌گردد و در هدر `X-Cart-Token` ارسال می‌شود.

| متد | مسیر | بدنه |
|---|---|---|
| GET | `/cart` | — |
| POST | `/cart/items` | `{ product_id, quantity? }` — فقط قطعات `confirmed` |
| PATCH | `/cart/items` | `{ product_id, quantity }` |
| DELETE | `/cart/items` | `{ product_id }` |

## سفارش (نیازمند توکن احراز هویت)

| متد | مسیر | توضیح |
|---|---|---|
| POST | `/orders` | هدر الزامی `Idempotency-Key` (جلوگیری از سفارش تکراری). بدنه: `cart_token`، `shipping_method` (peyk/post/tipax)، `receiver_name`، `receiver_mobile`، `province`، `city`، `postal_code`، `address_line` |

پاسخ: کد یکتای سفارش، مبالغ، اقلام با وضعیت `awaiting_supply_confirmation`.
هزینه ارسال: پیک ۶۵هزار، پست ۸۹هزار، تیپاکس ۱۲۰هزار تومان — رایگان بالای ۵ میلیون تومان.

## وضعیت‌های موجودی (قانون صادق‌بودن)

- `confirmed` — تأییدشده از تأمین‌کننده؛ قابل افزودن به سبد
- `on_request` — نیازمند استعلام؛ سفارش پس از استعلام
- `unavailable` — ناموجود

## اجرا

```bash
# محلی (تست):
php artisan migrate:fresh --seed && php artisan test

# Docker (پروژه کامل):
cp backend/.env.example backend/.env  # و رمزها را تنظیم کنید
docker compose up -d --build
docker compose exec app php artisan migrate --seed
# API روی http://localhost:8080/api
```
