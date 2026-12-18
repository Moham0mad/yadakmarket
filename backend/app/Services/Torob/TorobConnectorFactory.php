<?php

namespace App\Services\Torob;

/**
 * کارخانه پل ترب.
 *
 * فعلاً فقط NullTorobConnector برمی‌گرداند (فید فایل‌محور).
 * وقتی مستندات رسمی API ترب در دسترس باشد، TorobApiConnector
 * اینجا ثبت می‌شود و مصرف‌کنندگان بدون تغییر کد به آن سوئیچ می‌کنند.
 */
class TorobConnectorFactory
{
    public static function make(): TorobConnector
    {
        return app(NullTorobConnector::class);
    }
}
