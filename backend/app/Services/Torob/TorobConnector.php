<?php

namespace App\Services\Torob;

use Illuminate\Support\Collection;

/**
 * قرارداد پل اتصال به ترب.
 *
 * پیاده‌سازی فعلی فقط فید (XML/CSV) ارائه می‌کند که روش رسمی
 * ثبت محصولات در ترب برای پنل فروشندگان است.
 *
 * اگر ترب در آینده API رسمی برای به‌روزرسانی لحظه‌ای قیمت/موجودی
 * ارائه دهد، پیاده‌سازی TorobApiConnector این قرارداد را تکمیل می‌کند
 * و نیازی به تغییر سرویس فید یا کنترلرها نیست.
 */
interface TorobConnector
{
    /**
     * وضعیت اتصال به ترب. هرگز وضعیت موفق بدون پیکربندی واقعی برنمی‌گرداند.
     *
     * @return array{connected: bool, mode: string, message: string}
     */
    public function status(): array;

    /**
     * ارسال دسته‌ای محصولات (برای پیاده‌سازی آینده API).
     *
     * @return array{sent: bool, message: string}
     */
    public function pushProducts(Collection $entries): array;
}
