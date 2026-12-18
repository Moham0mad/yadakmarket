# راهنمای استقرار روی سرور واقعی (مرحله دوازدهم)

## پیش‌نیازهای سرور

- Ubuntu 22.04+ (یا هر لینوکس با Docker)
- Docker Engine 24+ و Docker Compose v2
- حداقل ۲GB رم و ۲۰GB دیسک
- دامنه متصل به IP سرور با رکورد A

## گام ۱ — آماده‌سازی

```bash
git clone https://github.com/Moham0mad/yadakmarket.git
cd yadakmarket
```

فایل‌های env را بسازید (از نمونه‌ها کپی و مقادیر را کامل کنید):
- `.env` در ریشه — فقط `POSTGRES_PASSWORD` و `MEILI_MASTER_KEY`
- `backend/.env` — از `backend/.env.production.example`؛ حتماً: `APP_KEY` تولید، `APP_DEBUG=false`، رمز دیتابیس، `ADMIN_PASSWORD`، `TOROB_FEED_TOKEN`

```bash
openssl rand -base64 32   # برای APP_KEY و توکن‌ها
```

## گام ۲ — اجرا

```bash
docker compose -f docker-compose.prod.yml build
docker compose -f docker-compose.prod.yml up -d

# مهاجرت و داده اولیه (فقط بار اول)
docker compose -f docker-compose.prod.yml exec app php artisan migrate --force
docker compose -f docker-compose.prod.yml exec app php artisan db:seed --force
```

سرویس‌ها: `app` (PHP-FPM)، `nginx` (80/443)، `frontend` (Next.js)، `queue` (worker)، `scheduler` (فرمان‌های زمان‌بندی‌شده مانند انقضای استعلام تأمین‌کنندگان)، `postgres`، `redis`، `meilisearch`.

## گام ۳ — HTTPS

```bash
sudo apt install certbot
docker compose -f docker-compose.prod.yml up -d nginx
sudo certbot certonly --webroot -w ./certbot-webroot-tmp -d yadakmarket.example
# یا با پوشه مشترک: mount پوشه گواهی‌ها و اجرای certbot در کانتینر
```

سپس در `docker/nginx/production.conf` بلاک 443 را از کامنت خارج کنید و ریدایرکت 301 را فعال کنید و `nginx` را reload کنید.

**تمدید خودکار:** cron روزانه `certbot renew` + `docker compose exec nginx nginx -s reload`.

> تا زمانی که گواهی نصب نشده، سایت روی HTTP سرویس می‌شود؛ پس از نصب، HTTPS اجباری می‌شود.

## گام ۴ — بکاپ‌گیری منظم

```bash
chmod +x scripts/backup.sh scripts/restore.sh
crontab -e
#   0 3 * * * /path/to/yadakmarket/scripts/backup.sh
```

- خروجی: `backups/yadakmarket-YYYY-MM-DD-HHMM.sql.gz`
- ۱۴ نسخه آخر خودکار نگهداری می‌شود
- **بازیابی:** `./scripts/restore.sh backups/FILE.sql.gz` (بخوانید هشدار داخل فایل)
- توصیه: نسخه بکاپ‌ها را به فضای ابری/سرور دوم هم منتقل کنید (rclone)

## گام ۵ — لاگ و مانیتورینگ

- لاگ‌های Laravel: `docker compose -f docker-compose.prod.yml exec app tail -f storage/logs/laravel-$(date +%F).log` (کانال `daily`، سطح `error`)
- سلامت سرویس‌ها: `curl https://دامنه/up` (route سلامت Laravel) و `docker compose ps`
- ورود/خروج رویدادهای مهم (ثبت سفارش، خطای OTP): در `storage/logs`
- ارتقای پیشنهادی بعدی: اتصال Sentry (متغیر `SENTRY_LARAVEL_DSN`) یا UptimeRobot برای مانیتورینگ خارجی

## چک‌لیست امنیتی پیش از انتشار

- [ ] `APP_DEBUG=false`
- [ ] `APP_KEY` یکتا تولید شده
- [ ] رمز دیتابیس و `POSTGRES_PASSWORD` قوی و یکتا
- [ ] `ADMIN_PASSWORD` قوی؛ پس از اولین ورود تغییر شود
- [ ] `TOROB_FEED_TOKEN` تنظیم شده (وگرنه فید غیرفعال است — عمدی)
- [ ] پورت‌های Meilisearch/Postgres/Redis از اینترنت بسته‌اند (در compose تولید فقط nginx پورت خارجی دارد)
- [ ] HTTPS فعال و HSTS ست شده
- [ ] محدودیت نرخ OTP فعال (پیش‌فرض کد: ۵ درخواست/۱ دقیقه، ۱۰ تأیید/۱ دقیقه)
- [ ] cron بکاپ فعال و یک بازیابی آزمایشی انجام شده
- [ ] `docker compose exec app php artisan queue:restart` پس از هر دیپلوی

## به‌روزرسانی نسخه (دیپلوی مجدد)

```bash
git pull
docker compose -f docker-compose.prod.yml build
docker compose -f docker-compose.prod.yml up -d
docker compose -f docker-compose.prod.yml exec app php artisan migrate --force
docker compose -f docker-compose.prod.yml exec queue php artisan queue:restart
```

## پورتال پرداخت و ترب

- **درگاه پرداخت:** checkout فعلی آزمایشی است؛ اتصال درگاه معتبر (زرین‌پال/پی‌پینگ/...) پس از اخذ قرارداد در مرحله بعدی انجام می‌شود. تا آن زمان هیچ پرداخت واقعی رخ نمی‌دهد.
- **ترب:** فید در `https://دامنه/api/torob/feed.csv?token=TOROB_FEED_TOKEN`؛ آدرس را در پنل فروشندگان ترب ثبت کنید. جزئیات: [docs/TOROB.md](TOROB.md)
