<?php

namespace App\Filament\Resources\VehicleModels\Schemas;

use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class VehicleModelForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('vehicle_make_id')->relationship('make', 'name')->label('سازنده')->required(),
                TextInput::make('name')->label('نام مدل')->required()->maxLength(255),
                TextInput::make('slug')->label('اسلاگ')->required()->unique(ignoreRecord: true),
                TextInput::make('sort_order')->label('ترتیب')->numeric()->default(0),
                Repeater::make('years')
                    ->label('سال‌های ساخت')
                    ->relationship('years')
                    ->schema([
                        TextInput::make('year')->label('سال')->numeric()->required()->minValue(1350)->maxValue(1450),
                    ])
                    ->columns(1)
                    ->columnSpanFull(),
                Repeater::make('trims')
                    ->label('تیپ‌ها / موتورها')
                    ->relationship('trims')
                    ->schema([
                        TextInput::make('name')->label('تیپ')->required()->maxLength(50),
                    ])
                    ->columns(1)
                    ->columnSpanFull(),
            ])->columns(2);
    }
}
