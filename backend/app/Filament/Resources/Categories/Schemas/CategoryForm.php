<?php

namespace App\Filament\Resources\Categories\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class CategoryForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')->label('نام')->required()->maxLength(255),
                TextInput::make('slug')->label('اسلاگ')->required()->unique(ignoreRecord: true),
                Select::make('parent_id')->label('دسته والد')->relationship('parent', 'name')->nullable(),
                TextInput::make('icon')->label('آیکون')->maxLength(50),
                TextInput::make('sort_order')->label('ترتیب')->numeric()->default(0),
                Toggle::make('is_active')->label('فعال')->default(true),
            ])->columns(2);
    }
}
