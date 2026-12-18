# اتصال به ترب (مرحله دهم)

## وضعیت فعلی: فید فایل‌محور + پل آماده برای API

اتصال واقعی به ترب فقط از مسیر رسمی پنل فروشندگان ترب انجام می‌شود.
این پروژه هنوز به هیچ سرویس ترب متصل نشده و هیچ اتصال ساختگی‌ای وجود ندارد.
آنچه ساخته شده، زیرساختی است که پس از پذیرش در پنل فروشندگان، بدون تغییر
معماری به ترب وصل می‌شود.

## سه لایه معماری

```
Product (DB)  →  TorobFeedService  →  TorobFeedFormatter  →  خروجی XML/CSV
                         ↓
                TorobConnector (پل API آینده)
                         ↓
                NullTorobConnector (فعلاً غیرفعال، بدون ادعای اتصال)
```

1. **`TorobFeedService`** — از محصولات فعال، رکورد نرمال‌شده می‌سازد.
   قواعد صادق‌بودن داده:
   - فقط محصولات `is_active` وارد فید می‌شوند.
   - محصولات `unavailable` (ناموجود) حذف می‌شوند.
   - `on_request` (قابل سفارش، موجودی تأییدنشده) به `pre_order` نگاشت می‌شود،
     هرگز `in_stock` نیست.
   - `in_stock` فقط برای `confirmed` (موجودی تأییدشده با استعلام معتبر تأمین‌کننده).
   - قیمت همیشه از دیتابیس خوانده می‌شود؛ هیچ قیمت کش‌شده یا دستی وجود ندارد.

2. **`TorobFeedFormatter`** — خروجی XML و CSV تولید می‌کند.
   نام فیلدها از `config/torob.php` (`fields`) خوانده می‌شود، بنابراین تطبیق
   نهایی با نام ستون‌های مستندات رسمی ترب فقط با تغییر config انجام می‌شود،
   بدون تغییر کد.

3. **`TorobConnector` + `NullTorobConnector`** — پل اتصال مستقیم API.
   اگر ترب API رسمی برای به‌روزرسانی لحظه‌ای ارائه دهد، کافی است
   `TorobApiConnector` این interface را پیاده‌سازی کند. تا آن زمان
   `NullTorobConnector` صادقانه اعلام می‌کند که اتصالی وجود ندارد
   (`/api/torob/status` → `{"connected": false, "mode": "feed_only"}`).

## endpoint های فید

| مسیر | توضیح |
|---|---|
| `GET /api/torob/feed.xml?token=...` | فید XML |
| `GET /api/torob/feed.csv?token=...` | فید CSV |
| `GET /api/torob/status` | وضعیت اتصال ترب (بدون نیاز به توکن) |

### امنیت فید

- تا `TOROB_FEED_TOKEN` در `.env` تنظیم نشده باشد، فید با **503** غیرفعال است
  و هیچ قیمتی منتشر نمی‌شود (تست‌شده).
- توکن اشتباه → **403**.
- آدرس فید به‌صورت `https://<دامنه>/api/torob/feed.csv?token=<توکن>` در
  پنل فروشندگان ترب ثبت می‌شود.

### تولید فایل برای بارگذاری دستی

```bash
php artisan torob:feed --format=csv   # خروجی: storage/app/torob/feed.csv
php artisan torob:feed --format=xml
```

## گام‌های اتصال واقعی (پس از ثبت‌نام در پنل فروشندگان ترب)

1. ثبت‌نام و تأیید فروشگاه در پنل رسمی ترب.
2. تطبیق نام فیلدها و مقادیر مجاز `availability` با مستندات رسمی؛
   فقط `config/torob.php` را ویرایش کنید.
3. تنظیم `TOROB_FEED_TOKEN` و `TOROB_SITE_URL` در `.env` تولید.
4. ثبت آدرس فید در پنل ترب.
5. اگر ترب API رسمی ارائه دهد: پیاده‌سازی `TorobApiConnector` با
   `TOROB_API_BASE_URL` و `TOROB_API_TOKEN` و ثبت آن در
   `TorobConnectorFactory`.

## متغیرهای env

| متغیر | نقش |
|---|---|
| `TOROB_FEED_TOKEN` | توکن دسترسی فید (بدون آن فید غیرفعال است) |
| `TOROB_SITE_URL` | آدرس عمومی سایت برای ساخت `product_url` |
| `TOROB_API_BASE_URL` | آدرس API ترب (فعلاً استفاده نمی‌شود) |
| `TOROB_API_TOKEN` | توکن API ترب (فعلاً استفاده نمی‌شود) |

## تست‌ها

`backend/tests/Feature/TorobFeedTest.php` — ۷ تست:
غیرفعال‌بودن فید بدون توکن، رد توکن اشتباه، حذف محصولات غیرفعال/ناموجود،
نگاشت صحیح `on_request → pre_order`، ساختار CSV، وضعیت صادقانه اتصال،
و تولید فایل با فرمان artisan.
