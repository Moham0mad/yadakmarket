# نقشه صفحات

## عمومی
- `/` صفحه اصلی
- `/vehicle/[make]/[model]/[year]` قطعات سازگار با خودرو
- `/category/[slug]` دسته‌بندی با فیلتر (قیمت، برند، خودرو، موجودی، نوع قطعه) و مرتب‌سازی
- `/product/[slug]` صفحه محصول
- `/search?q=` نتایج جستجو
- `/brands` و `/brands/[slug]`
- `/offers` و `/new-products`
- `/blog` و `/blog/[slug]`
- `/pages/[slug]`، `/faq`

## خرید
- `/cart`
- `/checkout` — آدرس ← روش ارسال ← پرداخت (سه گام، موبایل‌محور)
- `/order/success/[code]`

## حساب کاربری
- `/auth/login` — ورود با شماره موبایل و OTP
- `/account` داشبورد
- `/account/orders` و `/account/orders/[code]`
- `/account/addresses`، `/account/favorites`، `/account/invoices`
- `/account/support`، `/account/returns`

## پنل مدیریت (`/admin`، محافظت‌شده با نقش)
داشبورد │ محصولات │ دسته‌بندی‌ها │ برندها │ خودروها │ سازگاری قطعات │
سفارش‌ها │ مشتریان │ تأمین‌کنندگان │ سفارش خرید │ موجودی و قیمت │
تخفیف‌ها │ نظرات │ محتوا │ گزارش فروش/سود/پرفروش‌ها │ مرجوعی‌ها │ تنظیمات │ نقش‌ها
