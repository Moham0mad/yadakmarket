<?php

namespace App\Filament\Resources\VehicleMakes\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class VehicleMakeForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')->label('نام سازنده')->required()->maxLength(255),
                TextInput::make('slug')->label('اسلاگ')->required()->unique(ignoreRecord: true),
                TextInput::make('sort_order')->label('ترتیب')->numeric()->default(0),
            ])->columns(2);
    }
}
