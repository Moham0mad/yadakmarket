<?php

namespace App\Services;

use App\Models\OtpCode;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class OtpService
{
    public const CODE_TTL_MINUTES = 2;
    public const MAX_ATTEMPTS = 5;

    public function issue(string $mobile): void
    {
        $code = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);

        OtpCode::create([
            'mobile' => $mobile,
            'code_hash' => Hash::make($code),
            'purpose' => 'login',
            'expires_at' => now()->addMinutes(self::CODE_TTL_MINUTES),
        ]);

        // ارسال واقعی SMS پس از اتصال سرویس پیامک انجام می‌شود؛
        // در محیط توسعه کد در لاگ ثبت می‌شود تا جریان ورود قابل تست باشد.
        logger()->info('OTP issued', ['mobile' => $mobile, 'code' => $code]);
    }

    public function consume(string $mobile, string $code): User
    {
        $otp = OtpCode::where('mobile', $mobile)
            ->whereNull('used_at')
            ->orderByDesc('id')
            ->first();

        if (! $otp || $otp->expires_at->isPast()) {
            throw ValidationException::withMessages([
                'code' => 'کد تأیید منقضی شده است؛ کد جدید درخواست کنید.',
            ]);
        }

        if ($otp->attempts >= self::MAX_ATTEMPTS) {
            throw ValidationException::withMessages([
                'code' => 'تعداد تلاش‌ها بیش از حد مجاز است؛ کد جدید درخواست کنید.',
            ]);
        }

        if (! Hash::check($code, $otp->code_hash)) {
            $otp->increment('attempts');

            throw ValidationException::withMessages([
                'code' => 'کد تأیید نادرست است.',
            ]);
        }

        $otp->update(['used_at' => now()]);

        /** @var User $user */
        $user = User::firstOrCreate(
            ['mobile' => $mobile],
            ['name' => 'کاربر '.substr($mobile, -4)],
        );

        return $user;
    }
}
