<?php

namespace App\Filament\Resources\Products\Tables;

use App\Models\Product;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Table;

class ProductsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')
                    ->label('نام')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('brand.name')
                    ->label('برند')
                    ->sortable(),
                TextColumn::make('category.name')
                    ->label('دسته‌بندی')
                    ->sortable(),
                TextColumn::make('part_code')
                    ->label('کد فنی')
                    ->searchable(),
                TextColumn::make('price')
                    ->label('قیمت')
                    ->numeric(locale: 'fa')
                    ->sortable(),
                TextColumn::make('stock_status')
                    ->label('موجودی')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        Product::STOCK_CONFIRMED => 'موجود',
                        Product::STOCK_ON_REQUEST => 'قابل سفارش',
                        default => 'ناموجود',
                    })
                    ->color(fn (string $state): string => match ($state) {
                        Product::STOCK_CONFIRMED => 'success',
                        Product::STOCK_ON_REQUEST => 'warning',
                        default => 'gray',
                    })
                    ->sortable(),
                TextColumn::make('sales_count')
                    ->label('فروش')
                    ->numeric(locale: 'fa')
                    ->sortable(),
                IconColumn::make('is_active')
                    ->label('فعال')
                    ->boolean(),
            ])
            ->filters([
                SelectFilter::make('category')
                    ->relationship('category', 'name')
                    ->label('دسته‌بندی'),
                SelectFilter::make('brand')
                    ->relationship('brand', 'name')
                    ->label('برند'),
                SelectFilter::make('stock_status')
                    ->label('موجودی')
                    ->options([
                        Product::STOCK_CONFIRMED => 'موجود',
                        Product::STOCK_ON_REQUEST => 'قابل سفارش',
                        Product::STOCK_UNAVAILABLE => 'ناموجود',
                    ]),
                TernaryFilter::make('is_active')
                    ->label('فعال'),
            ])
            ->recordActions([
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
