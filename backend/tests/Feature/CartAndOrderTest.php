<?php

namespace Tests\Feature;

use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Testing\Fluent\AssertableJson;
use Tests\TestCase;

class CartAndOrderTest extends TestCase
{
    use RefreshDatabase;

    private string $cartToken;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(\Database\Seeders\DemoDataSeeder::class);
        $this->cartToken = $this->addConfirmedProductToCart();
    }

    private function addConfirmedProductToCart(): string
    {
        $product = Product::where('stock_status', Product::STOCK_CONFIRMED)->firstOrFail();

        $response = $this->withHeader('X-Cart-Token', '')->postJson('/api/cart/items', [
            'product_id' => $product->id,
            'quantity' => 2,
        ]);

        $response->assertOk();
        $token = $response->json('data.token');
        $this->assertNotNull($token);

        return $token;
    }

    public function test_cart_add_update_remove_flow(): void
    {
        $productId = Product::where('stock_status', Product::STOCK_CONFIRMED)->first()->id;
        $token = \Illuminate\Support\Str::uuid()->toString();
        $headers = ['X-Cart-Token' => $token];

        $this->withHeaders($headers)
            ->postJson('/api/cart/items', ['product_id' => $productId, 'quantity' => 2])
            ->assertOk()
            ->assertJson(fn (AssertableJson $json) => $json
                ->where('data.count', 2)
                ->etc());

        $this->withHeaders($headers)
            ->patchJson('/api/cart/items', ['product_id' => $productId, 'quantity' => 5])
            ->assertOk()
            ->assertJson(fn (AssertableJson $json) => $json
                ->where('data.count', 5)
                ->etc());

        $this->withHeaders($headers)
            ->deleteJson('/api/cart/items', ['product_id' => $productId])
            ->assertOk()
            ->assertJsonPath('data.count', 0);
    }

    public function test_order_requires_authentication(): void
    {
        $this->postJson('/api/orders', [
            'cart_token' => $this->cartToken,
            'shipping_method' => 'post',
            'receiver_name' => 'علی محمدی',
            'receiver_mobile' => '09121234567',
            'province' => 'تهران',
            'city' => 'تهران',
            'postal_code' => '1234567890',
            'address_line' => 'خیابان آزمایشی، پلاک ۱۲، واحد ۳',
        ])->assertUnauthorized();
    }

    public function test_order_created_with_awaiting_supply_status(): void
    {
        $user = \App\Models\User::factory()->create();

        $response = $this->actingAs($user)->postJson('/api/orders', [
            'cart_token' => $this->cartToken,
            'shipping_method' => 'post',
            'receiver_name' => 'علی محمدی',
            'receiver_mobile' => '09121234567',
            'province' => 'تهران',
            'city' => 'تهران',
            'postal_code' => '1234567890',
            'address_line' => 'خیابان آزمایشی، پلاک ۱۲، واحد ۳',
        ], ['Idempotency-Key' => 'test-key-1']);

        $response->assertCreated()
            ->assertJsonPath('data.status', 'awaiting_supply_confirmation');

        $this->assertDatabaseHas('order_items', ['supply_status' => 'awaiting_supply_confirmation']);
    }

    public function test_idempotency_key_prevents_duplicate_orders(): void
    {
        $user = \App\Models\User::factory()->create();
        $payload = [
            'cart_token' => $this->cartToken,
            'shipping_method' => 'post',
            'receiver_name' => 'علی محمدی',
            'receiver_mobile' => '09121234567',
            'province' => 'تهران',
            'city' => 'تهران',
            'postal_code' => '1234567890',
            'address_line' => 'خیابان آزمایشی، پلاک ۱۲، واحد ۳',
        ];

        $first = $this->actingAs($user)->postJson('/api/orders', $payload, ['Idempotency-Key' => 'same-key']);
        $second = $this->actingAs($user)->postJson('/api/orders', $payload, ['Idempotency-Key' => 'same-key']);

        $first->assertCreated();
        $second->assertOk();
        $this->assertSame($first->json('data.code'), $second->json('data.code'));
        $this->assertEquals(1, \App\Models\Order::count());
    }

    public function test_order_rejects_missing_idempotency_key(): void
    {
        $user = \App\Models\User::factory()->create();

        $this->actingAs($user)->postJson('/api/orders', [
            'cart_token' => $this->cartToken,
            'shipping_method' => 'post',
            'receiver_name' => 'علی محمدی',
            'receiver_mobile' => '09121234567',
            'province' => 'تهران',
            'city' => 'تهران',
            'postal_code' => '1234567890',
            'address_line' => 'خیابان آزمایشی، پلاک ۱۲، واحد ۳',
        ])->assertUnprocessable();
    }
}
