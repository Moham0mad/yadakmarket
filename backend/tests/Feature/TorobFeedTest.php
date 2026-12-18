<?php

namespace Tests\Feature;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TorobFeedTest extends TestCase
{
    use RefreshDatabase;

    private Product $confirmedProduct;

    private Product $onRequestProduct;

    private Product $unavailableProduct;

    private Product $inactiveProduct;

    protected function setUp(): void
    {
        parent::setUp();

        config([
            'torob.feed_token' => 'test-token',
            'torob.site_url' => 'https://yadakmarket.example',
            'torob.api.base_url' => null,
            'torob.api.token' => null,
        ]);

        $category = Category::factory()->create(['name' => 'فیلترها']);
        $brand = Brand::factory()->create(['name' => 'بوش']);

        $this->confirmedProduct = Product::factory()->create([
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'name' => 'فیلتر روغن پژو ۲۰۶',
            'price' => 250000,
            'stock_status' => 'confirmed',
            'is_active' => true,
        ]);

        $this->onRequestProduct = Product::factory()->create([
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'price' => 900000,
            'stock_status' => 'on_request',
            'is_active' => true,
        ]);

        $this->unavailableProduct = Product::factory()->create([
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'stock_status' => 'unavailable',
            'is_active' => true,
        ]);

        $this->inactiveProduct = Product::factory()->create([
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'stock_status' => 'confirmed',
            'is_active' => false,
        ]);
    }

    public function test_feed_is_disabled_without_token(): void
    {
        config(['torob.feed_token' => null]);

        $this->getJson('/api/torob/feed.xml')->assertStatus(503);
        $this->getJson('/api/torob/feed.csv')->assertStatus(503);
    }

    public function test_feed_rejects_wrong_token(): void
    {
        $this->getJson('/api/torob/feed.xml?token=wrong')->assertStatus(403);
    }

    public function test_xml_feed_contains_only_sellable_active_products(): void
    {
        $response = $this->getJson('/api/torob/feed.xml?token=test-token');

        $response->assertStatus(200)
            ->header('Content-Type', 'application/xml; charset=UTF-8');

        $xml = $response->getContent();

        $this->assertStringContainsString('<product_name>فیلتر روغن پژو ۲۰۶</product_name>', $xml);
        $this->assertStringContainsString('<price>250000</price>', $xml);
        $this->assertStringContainsString(
            '<product_url>https://yadakmarket.example/product/'.$this->confirmedProduct->slug.'</product_url>',
            $xml
        );

        $this->assertStringNotContainsString('unavailable', $xml);
        $this->assertStringNotContainsString('<product_id>'.$this->inactiveProduct->id.'</product_id>', $xml);
        $this->assertStringNotContainsString('<product_id>'.$this->unavailableProduct->id.'</product_id>', $xml);
        $this->assertSame(2, substr_count($xml, '<product>'));
    }

    public function test_on_request_products_are_mapped_to_pre_order_not_in_stock(): void
    {
        $xml = $this->getJson('/api/torob/feed.xml?token=test-token')->getContent();

        $this->assertStringContainsString('<availability>pre_order</availability>', $xml);
        $this->assertStringContainsString('<availability>in_stock</availability>', $xml);
        $this->assertSame(1, substr_count($xml, '<availability>in_stock</availability>'));
    }

    public function test_csv_feed_has_header_and_rows(): void
    {
        $csv = $this->getJson('/api/torob/feed.csv?token=test-token')
            ->assertStatus(200)
            ->getContent();

        $lines = array_values(array_filter(explode("\n", $csv)));
        $this->assertCount(3, $lines);

        $header = str_getcsv($lines[0], escape: '\\');
        $this->assertContains('product_id', $header);
        $this->assertContains('price', $header);
        $this->assertContains('availability', $header);

        $rows = array_map(fn ($line) => str_getcsv($line, escape: '\\'), array_slice($lines, 1));
        $prices = array_column($rows, array_search('price', $header));
        $this->assertEqualsCanonicalizing(['250000', '900000'], $prices);
    }

    public function test_status_reports_feed_only_mode_without_fake_connection(): void
    {
        $status = $this->getJson('/api/torob/status')
            ->assertStatus(200)
            ->json();

        $this->assertFalse($status['connected']);
        $this->assertSame('feed_only', $status['mode']);
    }

    public function test_artisan_feed_command_writes_file(): void
    {
        $this->artisan('torob:feed', ['--format' => 'csv'])->assertSuccessful();

        $path = storage_path('app/torob/feed.csv');
        $this->assertFileExists($path);

        $content = file_get_contents($path);
        $this->assertStringContainsString((string) $this->confirmedProduct->id, $content);

        unlink($path);
    }
}
