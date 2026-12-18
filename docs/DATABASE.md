# ساختار دیتابیس (PostgreSQL)

## هویت و دسترسی
- `users` — mobile (یکتا)، name، status
- `otp_codes` — mobile، code_hash، purpose، attempts، expires_at
- `admin_users`، `roles`، `permissions`، `role_permissions`

## خودرو
- `vehicle_makes` — نام سازنده (ایران‌خودرو، سایپا…)
- `vehicle_models` — make_id، نام مدل
- `vehicle_years` — model_id، سال ساخت
- `vehicle_trims` — model_id، تیپ/موتور (TU5، EF7…)

## کاتالوگ
- `categories` — parent_id، نام، اسلاگ، آیکون، ترتیب
- `brands` — نام، اسلاگ، لوگو، is_verified
- `products` — نام، اسلاگ، brand_id، category_id، کد فنی، شناسه یکتا، قیمت فروش، قیمت پیش از تخفیف، stock_status (سه‌حالته)، supply_lead_time_days، is_active، specs (JSONB)
- `product_images` — مسیر WebP/AVIF، ترتیب
- `product_vehicle_compatibility` — product_id، make/model/year/trim_id، source (catalog | supplier-verified)
- `related_products`، `alternative_products`
- `suppliers` — نام، اطلاعات تماس، شرایط همکاری، is_active
- `supplier_products` — supplier_id، product_id، قیمت خرید، موجودی اعلام‌شده، last_inquired_at، زمان تأمین
- `purchase_orders` + `purchase_order_items`

## خرید و سفارش
- `carts` + `cart_items`
- `orders` — کد یکتا، مبالغ، وضعیت، idempotency_key (جلوگیری از سفارش تکراری)
- `order_items` — قیمت لحظه ثبت، وضعیت تأمین هر آیتم
- `addresses`، `shipments`، `payments` (بدون ذخیره اطلاعات کارت)
- `discounts` + `discount_codes`
- `return_requests`

## تعامل و محتوا
- `reviews`، `questions`، `answers` (تأیید مدیریتی)
- `favorites`، `articles`، `pages`، `settings`، `faqs`
- `audit_logs`

## ترب و سئو
- `torob_feed_items` — وضعیت هر محصول در فید، آخرین قیمت/موجودی ارسال‌شده
- `seo_metas` — عنوان و توضیحات متا اختصاصی، canonical

## ایندکس‌های کلیدی
- `(category_id, price, is_active)` روی products
- `(product_id, make_id, model_id, year)` روی product_vehicle_compatibility
- جستجوی متنی (نام + کد فنی) در Meilisearch
