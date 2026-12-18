#!/bin/sh
# بکاپ روزانه PostgreSQL — با cron فراخوانی شود، مثلاً:
#   0 3 * * * /path/to/yadakmarket/scripts/backup.sh
# خروجی: backups/yadakmarket-YYYY-MM-DD-HHMM.sql.gz — ۱۴ نسخه آخر نگهداری می‌شود.

set -eu

cd "$(dirname "$0")/.."
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
RETENTION_DAYS=14
STAMP=$(date +%Y-%m-%d-%H%M)
OUT="backups/yadakmarket-${STAMP}.sql.gz"

mkdir -p backups

docker compose -f "$COMPOSE_FILE" exec -T postgres \
  pg_dump -U yadak yadakmarket | gzip > "$OUT"

echo "بکاپ ذخیره شد: $OUT"

find backups -name 'yadakmarket-*.sql.gz' -mtime "+${RETENTION_DAYS}" -delete
echo "بکاپ‌های قدیمی‌تر از ${RETENTION_DAYS} روز حذف شدند."
