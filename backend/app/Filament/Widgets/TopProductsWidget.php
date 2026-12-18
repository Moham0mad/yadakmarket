<?php

namespace App\Filament\Widgets;

use App\Models\Product;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget;
use Illuminate\Database\Eloquent\Builder;

class TopProductsWidget extends TableWidget
{
    protected int|string|array $columnSpan = 'full';

    public function table(Table $table): Table
    {
        return $table
            ->query(fn (): Builder => Product::query()->orderByDesc('sales_count')->limit(5))
            ->heading('پرفروش‌ترین محصولات')
            ->columns([
                TextColumn::make('name')->label('محصول'),
                TextColumn::make('brand.name')->label('برند'),
                TextColumn::make('price')->label('قیمت')->numeric(locale: 'fa'),
                TextColumn::make('sales_count')->label('تعداد فروش')->numeric(locale: 'fa'),
                TextColumn::make('stock_status')->label('موجودی')->badge(),
            ]);
    }
}
