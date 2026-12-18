<?php

namespace App\Filament\Resources\SupplierProducts\Tables;

use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Support\Carbon;

class SupplierProductsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('supplier.name')
                    ->label('تأمین‌کننده')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('product.name')
                    ->label('محصول')
                    ->searchable(),
                TextColumn::make('purchase_price')
                    ->label('قیمت خرید')
                    ->numeric(locale: 'fa')
                    ->sortable(),
                TextColumn::make('declared_stock')
                    ->label('موجودی اعلام‌شده')
                    ->numeric(locale: 'fa')
                    ->sortable(),
                TextColumn::make('supply_lead_time_days')
                    ->label('زمان تأمین')
                    ->numeric(locale: 'fa'),
                TextColumn::make('last_inquired_at')
                    ->label('آخرین استعلام')
                    ->since(locale: 'fa')
                    ->sortable(),
            ])
            ->filters([
                SelectFilter::make('supplier')
                    ->relationship('supplier', 'name')
                    ->label('تأمین‌کننده'),
            ])
            ->recordActions([
                EditAction::make(),
            ]);
    }
}
