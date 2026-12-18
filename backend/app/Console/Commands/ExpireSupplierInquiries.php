<?php

namespace App\Console\Commands;

use App\Models\Product;
use App\Models\SupplierProduct;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;

class ExpireSupplierInquiries extends Command
{
    protected $signature = 'suppliers:expire-inquiries {--hours=48}';

    protected $description = 'قطعات موجود قطعی که استعلام آن‌ها از عمر مجاز گذشته است را به وضعیت «قابل سفارش» برمی‌گرداند';

    public function handle(): int
    {
        $cutoff = Carbon::now()->subHours((int) $this->option('hours'));

        $staleWithSupplier = SupplierProduct::query()
            ->selectRaw('product_id, max(last_inquired_at) as latest')
            ->groupBy('product_id')
            ->havingRaw('max(last_inquired_at) < ?', [$cutoff])
            ->pluck('product_id');

        $withoutSupplier = Product::query()
            ->whereDoesntHave('supplierProducts')
            ->where('stock_status', Product::STOCK_CONFIRMED)
            ->pluck('id');

        $updated = Product::query()
            ->whereIn('id', $staleWithSupplier->merge($withoutSupplier)->unique())
            ->where('stock_status', Product::STOCK_CONFIRMED)
            ->update(['stock_status' => Product::STOCK_ON_REQUEST]);

        $this->info("{$updated} محصول به وضعیت «قابل سفارش» برگشت.");

        return self::SUCCESS;
    }
}
