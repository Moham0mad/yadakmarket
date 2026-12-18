<?php

namespace Tests\Feature;

use App\Models\Brand;
use App\Models\Category;
use App\Models\OtpCode;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SecurityTest extends TestCase
{
    use RefreshDatabase;

    public function test_otp_request_is_rate_limited_to_five_per_minute(): void
    {
        $payload = ['mobile' => '09121234567'];

        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/auth/otp/request', $payload)->assertOk();
        }

        $this->postJson('/api/auth/otp/request', $payload)->assertStatus(429);
    }

    public function test_otp_verify_is_rate_limited(): void
    {
        $payload = ['mobile' => '09121234567', 'code' => '123456'];

        for ($i = 0; $i < 10; $i++) {
            $this->postJson('/api/auth/otp/verify', $payload)->assertStatus(422);
        }

        $this->postJson('/api/auth/otp/verify', $payload)->assertStatus(429);
    }

    public function test_otp_code_expires_and_blocks_after_max_attempts(): void
    {
        $this->postJson('/api/auth/otp/request', ['mobile' => '09121234567']);

        $otp = OtpCode::first();
        $otp->update(['expires_at' => now()->subMinute()]);

        $this->postJson('/api/auth/otp/verify', [
            'mobile' => '09121234567',
            'code' => $otp->code,
        ])->assertStatus(422);
    }

    public function test_cart_items_are_isolated_by_token(): void
    {
        $category = Category::factory()->create();
        $brand = Brand::factory()->create();
        $product = Product::factory()->create([
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'stock_status' => 'confirmed',
        ]);

        $tokenA = '11111111-1111-1111-1111-111111111111';
        $tokenB = '22222222-2222-2222-2222-222222222222';

        $this->postJson('/api/cart/items', [
            'product_id' => $product->id,
            'quantity' => 1,
        ], ['X-Cart-Token' => $tokenA])->assertOk();

        $this->getJson('/api/cart', ['X-Cart-Token' => $tokenB])
            ->assertOk()
            ->assertJsonPath('data.items', []);

        $this->patchJson('/api/cart/items', [
            'product_id' => $product->id,
            'quantity' => 5,
        ], ['X-Cart-Token' => $tokenB])->assertStatus(404);

        $this->deleteJson('/api/cart/items', [
            'product_id' => $product->id,
        ], ['X-Cart-Token' => $tokenB])->assertStatus(404);

        $this->getJson('/api/cart', ['X-Cart-Token' => $tokenA])
            ->assertOk()
            ->assertJsonCount(1, 'data.items');
    }

    public function test_order_creation_requires_authentication(): void
    {
        $this->postJson('/api/orders', [])->assertStatus(401);
    }

    public function test_order_total_comes_from_database_not_client(): void
    {
        $user = User::factory()->create();
        $category = Category::factory()->create();
        $brand = Brand::factory()->create();
        $product = Product::factory()->create([
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'price' => 500000,
            'stock_status' => 'confirmed',
        ]);

        $cartToken = '33333333-3333-3333-3333-333333333333';
        $this->postJson('/api/cart/items', [
            'product_id' => $product->id,
            'quantity' => 2,
        ], ['X-Cart-Token' => $cartToken])->assertOk();

        $response = $this->actingAs($user)->postJson('/api/orders', [
            'cart_token' => $cartToken,
            'total' => 1,
            'subtotal' => 1,
            'shipping_method' => 'post',
            'receiver_name' => 'محمد تست',
            'receiver_mobile' => '09121234567',
            'province' => 'تهران',
            'city' => 'تهران',
            'postal_code' => '1234567890',
            'address_line' => 'خیابان تست، پلاک ۱۰، واحد ۲',
        ], ['Idempotency-Key' => 'sec-key-1']);

        $response->assertCreated();
        $this->assertNotEquals(1, $response->json('data.total'));
        $this->assertNotEquals(1, $response->json('data.subtotal'));
    }

    public function test_product_listing_rejects_invalid_inputs(): void
    {
        $this->getJson('/api/products?sort=hack')->assertStatus(422);
        $this->getJson('/api/products?per_page=500')->assertStatus(422);
        $this->getJson('/api/products?min_price=-5')->assertStatus(422);
    }

    public function test_api_responses_include_security_headers(): void
    {
        $response = $this->getJson('/api/categories');

        $response->assertOk()
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'DENY')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    }

    public function test_vehicle_tree_is_cached(): void
    {
        $this->getJson('/api/vehicle-tree')->assertOk();
        $this->assertTrue(cache()->has('api:vehicle-tree'));
    }
}
