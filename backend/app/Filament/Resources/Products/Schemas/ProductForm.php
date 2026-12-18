<?php

namespace App\Filament\Resources\Products\Schemas;

use App\Models\Product;
use Filament\Forms\Components\KeyValue;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class ProductForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('category_id')
                    ->relationship('category', 'name')
                    ->label('دسته‌بندی')
                    ->required(),
                Select::make('brand_id')
                    ->relationship('brand', 'name')
                    ->label('برند')
                    ->required(),
                TextInput::make('name')
                    ->label('نام محصول')
                    ->required()
                    ->maxLength(255),
                TextInput::make('slug')
                    ->label('اسلاگ')
                    ->unique(ignoreRecord: true)
                    ->required()
                    ->maxLength(255),
                TextInput::make('part_code')
                    ->label('کد فنی')
                    ->unique(ignoreRecord: true)
                    ->required()
                    ->maxLength(100),
                Textarea::make('description')
                    ->label('توضیحات')
                    ->columnSpanFull(),
                KeyValue::make('specs')
                    ->label('مشخصات فنی')
                    ->keyLabel('عنوان')
                    ->valueLabel('مقدار'),
                TextInput::make('price')
                    ->label('قیمت فروش (تومان)')
                    ->numeric()
                    ->required()
                    ->minValue(0),
                TextInput::make('old_price')
                    ->label('قیمت پیش از تخفیف (تومان)')
                    ->numeric()
                    ->minValue(0),
                Select::make('stock_status')
                    ->label('وضعیت موجودی')
                    ->options([
                        Product::STOCK_CONFIRMED => 'موجود (تأییدشده)',
                        Product::STOCK_ON_REQUEST => 'قابل سفارش (نیازمند استعلام)',
                        Product::STOCK_UNAVAILABLE => 'ناموجود',
                    ])
                    ->required(),
                TextInput::make('supply_lead_time_days')
                    ->label('زمان تأمین (روز کاری)')
                    ->numeric()
                    ->minValue(0)
                    ->maxValue(255),
                Toggle::make('warranty')
                    ->label('ضمانت اصالت'),
                Toggle::make('is_active')
                    ->label('فعال')
                    ->default(true),
            ])
            ->columns(2);
    }
}
