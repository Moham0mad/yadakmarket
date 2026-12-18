<?php

namespace App\Filament\Resources\Suppliers\Tables;

use App\Models\SupplierProduct;
use Filament\Actions\Action;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Support\Carbon;

class SuppliersTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')
                    ->label('نام')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('contact_name')
                    ->label('رابط')
                    ->searchable(),
                TextColumn::make('phone')
                    ->label('تلفن'),
                TextColumn::make('products_count')
                    ->counts('products')
                    ->label('تعداد کالا')
                    ->numeric(locale: 'fa'),
                IconColumn::make('is_active')
                    ->label('فعال')
                    ->boolean(),
            ])
            ->filters([])
            ->recordActions([
                Action::make('inquire')
                    ->label('استعلام موجودی')
                    ->icon('heroicon-o-arrow-path')
                    ->action(function ($record) {
                        SupplierProduct::where('supplier_id', $record->id)
                            ->update(['last_inquired_at' => Carbon::now()]);
                    })
                    ->requiresConfirmation(),
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
