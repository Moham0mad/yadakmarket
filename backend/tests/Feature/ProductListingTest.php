<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductListingTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(\Database\Seeders\DemoDataSeeder::class);
    }

    public function test_lists_products_paginated(): void
    {
        $response = $this->getJson('/api/products');

        $response->assertOk()
            ->assertJsonStructure(['data' => [['name', 'slug', 'price', 'stock_status']], 'meta']);
        $this->assertCount(6, $response->json('data'));
    }

    public function test_filters_by_category(): void
    {
        $response = $this->getJson('/api/products?category=brake-system');

        $this->assertCount(2, $response->json('data'));
    }

    public function test_sorts_by_cheapest(): void
    {
        $prices = $this->getJson('/api/products?sort=cheapest')->json('data.*.price');

        $sorted = $prices;
        sort($sorted);
        $this->assertSame($sorted, $prices);
    }

    public function test_filters_by_vehicle_compatibility(): void
    {
        // سمند دارای سازگاری ثبت‌شده برای سه قطعه است
        $modelId = \App\Models\VehicleModel::where('name', 'سمند')->first()->id;

        $data = $this->getJson("/api/products?vehicle_model={$modelId}")->json('data');

        $this->assertCount(3, $data);
    }

    public function test_filters_by_price_range(): void
    {
        $data = $this->getJson('/api/products?min_price=1000000&max_price=3000000')->json('data');

        collect($data)->each(fn ($item) => $this->assertTrue(
            $item['price'] >= 1_000_000 && $item['price'] <= 3_000_000
        ));
        $this->assertNotEmpty($data);
    }

    public function test_shows_product_with_verified_compatibility(): void
    {
        $response = $this->getJson('/api/products/front-brake-pad-206');

        $response->assertOk();
        $compatibilities = $response->json('data.compatible_vehicles');
        $this->assertNotEmpty($compatibilities);
        $this->assertEquals('catalog', $compatibilities[0]['source']);
    }

    public function test_cart_rejects_on_request_products(): void
    {
        $product = \App\Models\Product::where('stock_status', 'on_request')->first();

        $this->postJson('/api/cart/items', ['product_id' => $product->id])
            ->assertUnprocessable();
    }
}
