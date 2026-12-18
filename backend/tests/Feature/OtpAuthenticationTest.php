<?php

namespace Tests\Feature;

use App\Models\OtpCode;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Tests\TestCase;

class OtpAuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_request_creates_hashed_otp(): void
    {
        $this->postJson('/api/auth/otp/request', ['mobile' => '09121234567'])
            ->assertOk();

        $otp = OtpCode::where('mobile', '09121234567')->first();

        $this->assertNotNull($otp);
        $this->assertGreaterThanOrEqual(55, strlen($otp->code_hash));
        $this->assertTrue(now()->lt($otp->expires_at));
    }

    public function test_request_rejects_invalid_mobile(): void
    {
        $this->postJson('/api/auth/otp/request', ['mobile' => '12345'])
            ->assertUnprocessable();
    }

    public function test_request_is_rate_limited(): void
    {
        foreach (range(1, 5) as $i) {
            $this->postJson('/api/auth/otp/request', ['mobile' => '09121234567'])
                ->assertOk();
        }

        $this->postJson('/api/auth/otp/request', ['mobile' => '09121234567'])
            ->assertStatus(429);
    }

    public function test_verify_with_wrong_code_fails_and_counts_attempt(): void
    {
        $this->postJson('/api/auth/otp/request', ['mobile' => '09121234567']);

        $this->postJson('/api/auth/otp/verify', [
            'mobile' => '09121234567',
            'code' => '000001',
        ])->assertUnprocessable();

        $this->assertEquals(1, OtpCode::first()->attempts);
    }

    public function test_verify_with_correct_code_creates_user_and_token(): void
    {
        $issuedCode = null;
        Log::listen(function ($event) use (&$issuedCode) {
            if (isset($event->context['code'])) {
                $issuedCode ??= $event->context['code'];
            }
        });

        $this->postJson('/api/auth/otp/request', ['mobile' => '09121234567']);
        $this->assertNotNull($issuedCode);

        $response = $this->postJson('/api/auth/otp/verify', [
            'mobile' => '09121234567',
            'code' => $issuedCode,
        ]);

        $response->assertOk()->assertJsonStructure(['token', 'user' => ['id', 'name', 'mobile']]);

        $this->assertDatabaseHas('users', ['mobile' => '09121234567']);
        $this->assertNotNull(OtpCode::first()->used_at);

        $this->getJson('/api/user', ['Authorization' => 'Bearer '.$response->json('token')])
            ->assertOk();
    }
}
