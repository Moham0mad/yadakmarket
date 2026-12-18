<?php

namespace App\Filament\Resources\PurchaseOrders\Tables;

use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class PurchaseOrdersTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('id')
                    ->label('شماره')
                    ->sortable(),
                TextColumn::make('supplier.name')
                    ->label('تأمین‌کننده')
                    ->searchable(),
                TextColumn::make('status')
                    ->label('وضعیت')
                    ->badge()
                    ->sortable(),
                TextColumn::make('items_count')
                    ->counts('items')
                    ->label('تعداد ردیف')
                    ->numeric(locale: 'fa'),
                TextColumn::make('created_at')
                    ->label('تاریخ')
                    ->dateTime('Y/m/d', locale: 'fa')
                    ->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')
                    ->label('وضعیت')
                    ->options([
                        'draft' => 'پیش‌نویس',
                        'sent' => 'ارسال‌شده',
                        'received' => 'دریافت‌شده',
                        'cancelled' => 'لغوشده',
                    ]),
            ])
            ->recordActions([
                EditAction::make(),
            ]);
    }
}
