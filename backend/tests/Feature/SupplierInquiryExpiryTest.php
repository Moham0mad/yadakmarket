<?php

namespace Tests\Feature;

use App\Console\Commands\ExpireSupplierInquiries;
use App\Models\Product;
use App\Models\Supplier;
use App\Models\SupplierProduct;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class SupplierInquiryExpiryTest extends TestCase
{
    use RefreshDatabase;

    public function test_stale_confirmed_products_flip_to_on_request(): void
    {
        $supplier = Supplier::create(['name' => 'تأمین‌کننده تست']);

        $fresh = Product::factory()->create(['stock_status' => Product::STOCK_CONFIRMED]);
        SupplierProduct::create([
            'supplier_id' => $supplier->id,
            'product_id' => $fresh->id,
            'purchase_price' => 100,
            'declared_stock' => 10,
            'supply_lead_time_days' => 2,
            'last_inquired_at' => Carbon::now()->subHour(),
        ]);

        $stale = Product::factory()->create(['stock_status' => Product::STOCK_CONFIRMED]);
        SupplierProduct::create([
            'supplier_id' => $supplier->id,
            'product_id' => $stale->id,
            'purchase_price' => 100,
            'declared_stock' => 10,
            'supply_lead_time_days' => 2,
            'last_inquired_at' => Carbon::now()->subHours(72),
        ]);

        $neverInquired = Product::factory()->create(['stock_status' => Product::STOCK_CONFIRMED]);

        $this->artisan(ExpireSupplierInquiries::class)->assertSuccessful();

        $this->assertEquals(Product::STOCK_CONFIRMED, $fresh->fresh()->stock_status);
        $this->assertEquals(Product::STOCK_ON_REQUEST, $stale->fresh()->stock_status);
        $this->assertEquals(Product::STOCK_ON_REQUEST, $neverInquired->fresh()->stock_status);
    }

    public function test_unavailable_products_are_untouched(): void
    {
        $product = Product::factory()->create(['stock_status' => Product::STOCK_UNAVAILABLE]);

        $this->artisan(ExpireSupplierInquiries::class)->assertSuccessful();

        $this->assertEquals(Product::STOCK_UNAVAILABLE, $product->fresh()->stock_status);
    }
}
