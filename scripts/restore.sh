#!/bin/sh
# بازیابی بکاپ — استفاده:
#   ./scripts/restore.sh backups/yadakmarket-2026-12-19-0300.sql.gz
# هشدار: محتوای فعلی دیتابیس تولید جایگزین می‌شود؛ قبل از اجرا اطمینان حاصل کنید.

set -eu

cd "$(dirname "$0")/.."
FILE="${1:?فایل بکاپ را به‌عنوان آرگومان بدهید: ./scripts/restore.sh backups/FILE.sql.gz}"
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"

[ -f "$FILE" ] || { echo "فایل $FILE پیدا نشد."; exit 1; }

echo "بازیابی $FILE — ۵ ثانیه فرصت لغو (Ctrl+C)"
sleep 5

gunzip -c "$FILE" | docker compose -f "$COMPOSE_FILE" exec -T postgres \
  psql -U yadak -d yadakmarket

echo "بازیابی کامل شد. برای پاک‌سازی کش: docker compose -f $COMPOSE_FILE exec app php artisan cache:clear"
