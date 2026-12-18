<?php

namespace App\Filament\Widgets;

use App\Models\Order;
use App\Models\Product;
use App\Models\SupplierProduct;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use Illuminate\Support\Facades\DB;

class SalesStatsWidget extends BaseWidget
{
    protected function getStats(): array
    {
        $salesTotal = (int) Order::whereNot('status', Order::STATUS_CANCELLED)->sum('total');
        $awaitingSupply = Order::where('status', Order::STATUS_AWAITING_SUPPLY)->count();
        $activeProducts = Product::where('is_active', true)->count();

        $profitEstimate = (int) DB::table('order_items')
            ->join('supplier_products', function ($join) {
                $join->on('order_items.product_id', '=', 'supplier_products.product_id')
                    ->whereRaw('supplier_products.purchase_price = (
                        select min(sp2.purchase_price)
                        from supplier_products sp2
                        where sp2.product_id = supplier_products.product_id
                    )');
            })
            ->sum(DB::raw('order_items.quantity * (order_items.unit_price - supplier_products.purchase_price)'));

        return [
            Stat::make('فروش کل (تومان)', number_format($salesTotal, 0, '.', '٬')),
            Stat::make('سفارش‌های در انتظار تأمین', number_format($awaitingSupply, 0, '.', '٬'))
                ->color($awaitingSupply > 0 ? 'warning' : 'success'),
            Stat::make('سود تقریبی بر مبنای ارزان‌ترین تأمین‌کننده (تومان)', number_format($profitEstimate, 0, '.', '٬')),
            Stat::make('محصولات فعال', number_format($activeProducts, 0, '.', '٬')),
        ];
    }
}
