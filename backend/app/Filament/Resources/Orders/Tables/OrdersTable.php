<?php

namespace App\Filament\Resources\Orders\Tables;

use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class OrdersTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('code')
                    ->label('کد')
                    ->searchable(),
                TextColumn::make('user.name')
                    ->label('مشتری')
                    ->searchable(),
                TextColumn::make('status')
                    ->label('وضعیت')
                    ->badge()
                    ->sortable(),
                TextColumn::make('total')
                    ->label('مبلغ نهایی')
                    ->numeric(locale: 'fa')
                    ->sortable(),
                TextColumn::make('created_at')
                    ->label('تاریخ ثبت')
                    ->dateTime('Y/m/d H:i', locale: 'fa')
                    ->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')
                    ->label('وضعیت')
                    ->options([
                        'awaiting_supply_confirmation' => 'در انتظار تأیید موجودی',
                        'confirmed' => 'تأییدشده',
                        'cancelled' => 'لغوشده',
                    ]),
            ])
            ->recordActions([
                EditAction::make(),
            ]);
    }
}
