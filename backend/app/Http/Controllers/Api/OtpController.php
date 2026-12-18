<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\OtpService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OtpController extends Controller
{
    public function __construct(private readonly OtpService $otp)
    {
    }

    public function request(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'mobile' => ['required', 'string', 'regex:/^09\d{9}$/'],
        ]);

        $this->otp->issue($validated['mobile']);

        return response()->json([
            'message' => 'کد تأیید ارسال شد. (در محیط توسعه، کد در لاگ سرور ثبت می‌شود)',
        ]);
    }

    public function verify(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'mobile' => ['required', 'string', 'regex:/^09\d{9}$/'],
            'code' => 'required|string|digits:6',
        ]);

        $user = $this->otp->consume($validated['mobile'], $validated['code']);

        return response()->json([
            'token' => $user->createToken('mobile-login')->plainTextToken,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'mobile' => $user->mobile,
            ],
        ]);
    }
}
