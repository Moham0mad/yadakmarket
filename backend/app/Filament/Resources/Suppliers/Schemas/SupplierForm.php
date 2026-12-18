<?php

namespace App\Filament\Resources\Suppliers\Schemas;

use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class SupplierForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->label('نام تأمین‌کننده')
                    ->required()
                    ->maxLength(255),
                TextInput::make('contact_name')
                    ->label('شخص رابط')
                    ->maxLength(255),
                TextInput::make('phone')
                    ->label('تلفن')
                    ->tel()
                    ->maxLength(20),
                Textarea::make('terms')
                    ->label('شرایط همکاری')
                    ->columnSpanFull(),
                Toggle::make('is_active')
                    ->label('فعال')
                    ->default(true),
            ])
            ->columns(2);
    }
}
