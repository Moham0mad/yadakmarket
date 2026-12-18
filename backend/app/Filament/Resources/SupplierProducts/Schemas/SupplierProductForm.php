<?php

namespace App\Filament\Resources\SupplierProducts\Schemas;

use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class SupplierProductForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('supplier_id')
                    ->relationship('supplier', 'name')
                    ->label('تأمین‌کننده')
                    ->required(),
                Select::make('product_id')
                    ->relationship('product', 'name')
                    ->label('محصول')
                    ->searchable()
                    ->required(),
                TextInput::make('purchase_price')
                    ->label('قیمت خرید (تومان)')
                    ->numeric()
                    ->required()
                    ->minValue(0),
                TextInput::make('declared_stock')
                    ->label('موجودی اعلام‌شده')
                    ->numeric()
                    ->required()
                    ->minValue(0),
                TextInput::make('supply_lead_time_days')
                    ->label('زمان تأمین (روز)')
                    ->numeric()
                    ->required()
                    ->minValue(0)
                    ->maxValue(255),
                DateTimePicker::make('last_inquired_at')
                    ->label('آخرین استعلام')
                    ->displayFormat('Y/m/d H:i'),
            ])
            ->columns(2);
    }
}
