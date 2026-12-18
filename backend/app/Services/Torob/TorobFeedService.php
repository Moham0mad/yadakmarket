<?php

namespace App\Services\Torob;

use App\Models\Product;
use Illuminate\Support\Collection;

/**
 * ساخت رکوردهای نرمال‌شده فید ترب از محصولات فعال.
 *
 * قواعد صادق‌بودن داده:
 * - فقط محصولات is_active در فید می‌روند.
 * - محصولات با موجودی unavailable حذف می‌شوند.
 * - on_request به مقدار pre_order نگاشت می‌شود، نه in_stock.
 * - قیمت همیشه همان قیمت واقعی ثبت‌شده در دیتابیس است.
 */
class TorobFeedService
{
    public function entries(): Collection
    {
        return Product::active()
            ->with(['category:id,name,slug', 'brand:id,name,slug'])
            ->whereIn('stock_status', array_keys(config('torob.availability')))
            ->orderBy('id')
            ->get()
            ->map(fn (Product $product) => $this->entry($product));
    }

    public function entry(Product $product): array
    {
        $siteUrl = rtrim(config('torob.site_url'), '/');

        $data = [
            'product_id' => (string) $product->id,
            'product_name' => $product->name,
            'price' => (string) $product->price,
            'old_price' => $product->old_price ? (string) $product->old_price : '',
            'availability' => config('torob.availability')[$product->stock_status],
            'product_url' => "{$siteUrl}/product/{$product->slug}",
            'image_url' => $product->images->isNotEmpty() && $product->images->first()->path
                ? rtrim(url('/'), '/').'/storage/'.$product->images->first()->path
                : '',
            'category' => $product->category->name,
            'brand' => $product->brand->name,
            'warranty' => $product->warranty ? 'دارد' : 'ندارد',
            'description' => (string) $product->description,
        ];

        return $this->mapFieldNames($data);
    }

    private function mapFieldNames(array $data): array
    {
        $fields = config('torob.fields');

        return collect($data)
            ->mapWithKeys(fn ($value, $key) => [$fields[$key] ?? $key => $value])
            ->all();
    }
}
