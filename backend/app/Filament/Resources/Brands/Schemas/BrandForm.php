<?php

namespace App\Filament\Resources\Brands\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class BrandForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')->label('نام برند')->required()->maxLength(255),
                TextInput::make('slug')->label('اسلاگ')->required()->unique(ignoreRecord: true),
                Toggle::make('is_verified')->label('تأییدشده'),
            ])->columns(2);
    }
}
