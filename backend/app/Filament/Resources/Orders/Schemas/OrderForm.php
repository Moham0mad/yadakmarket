<?php

namespace App\Filament\Resources\Orders\Schemas;

use App\Models\Order;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class OrderForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('code')
                    ->label('کد سفارش')
                    ->disabled(),
                Select::make('status')
                    ->label('وضعیت')
                    ->options([
                        Order::STATUS_AWAITING_SUPPLY => 'در انتظار تأیید موجودی',
                        Order::STATUS_CONFIRMED => 'تأییدشده',
                        Order::STATUS_CANCELLED => 'لغوشده',
                    ])
                    ->required(),
                TextInput::make('receiver_name')
                    ->label('گیرنده')
                    ->required(),
                TextInput::make('receiver_mobile')
                    ->label('موبایل گیرنده')
                    ->required(),
                TextInput::make('province')
                    ->label('استان')
                    ->required(),
                TextInput::make('city')
                    ->label('شهر')
                    ->required(),
                Textarea::make('address_line')
                    ->label('نشانی')
                    ->columnSpanFull(),
                TextInput::make('shipping_method')
                    ->label('روش ارسال')
                    ->disabled(),
                TextInput::make('total')
                    ->label('مبلغ نهایی')
                    ->numeric()
                    ->disabled(),
            ])
            ->columns(2);
    }
}
