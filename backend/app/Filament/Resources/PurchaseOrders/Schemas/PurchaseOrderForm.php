<?php

namespace App\Filament\Resources\PurchaseOrders\Schemas;

use App\Models\PurchaseOrder;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class PurchaseOrderForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('supplier_id')
                    ->relationship('supplier', 'name')
                    ->label('تأمین‌کننده')
                    ->required(),
                Select::make('status')
                    ->label('وضعیت')
                    ->options([
                        PurchaseOrder::STATUS_DRAFT => 'پیش‌نویس',
                        PurchaseOrder::STATUS_SENT => 'ارسال‌شده',
                        PurchaseOrder::STATUS_RECEIVED => 'دریافت‌شده',
                        PurchaseOrder::STATUS_CANCELLED => 'لغوشده',
                    ])
                    ->default(PurchaseOrder::STATUS_DRAFT)
                    ->required(),
                Textarea::make('notes')
                    ->label('یادداشت')
                    ->columnSpanFull(),
            ]);
    }
}
