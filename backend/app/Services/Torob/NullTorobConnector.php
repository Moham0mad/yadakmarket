<?php

namespace App\Services\Torob;

use Illuminate\Support\Collection;

/**
 * پیاده‌سازی غیرفعال پل ترب.
 *
 * تا زمانی که اطلاعات اتصال واقعی (TOROB_API_BASE_URL و TOROB_API_TOKEN)
 * پیکربندی نشده باشد، این کلاس پاسخ می‌دهد و هرگز اتصال موفق
 * ساختگی گزارش نمی‌کند. فقط فید فایل‌محور قابل استفاده است.
 */
class NullTorobConnector implements TorobConnector
{
    public function status(): array
    {
        $configured = config('torob.api.base_url') && config('torob.api.token');

        if (! $configured) {
            return [
                'connected' => false,
                'mode' => 'feed_only',
                'message' => 'اتصال مستقیم به API ترب پیکربندی نشده است. فقط فید XML/CSV فعال است؛ اطلاعات اعتبارسنجی API باید مطابق مستندات رسمی پنل فروشندگان ترب تنظیم شود.',
            ];
        }

        return [
            'connected' => false,
            'mode' => 'pending_implementation',
            'message' => 'اطلاعات اتصال API تنظیم شده اما پیاده‌سازی کلاینت API ترب هنوز انجام نشده است؛ پس از دریافت مستندات رسمی تکمیل می‌شود.',
        ];
    }

    public function pushProducts(Collection $entries): array
    {
        return [
            'sent' => false,
            'message' => 'ارسال مستقیم به API ترب در دسترس نیست. از فید XML/CSV در آدرس /api/torob/feed استفاده کنید.',
        ];
    }
}
