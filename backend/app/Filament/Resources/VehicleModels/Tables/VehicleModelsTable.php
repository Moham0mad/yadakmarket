<?php

namespace App\Filament\Resources\VehicleModels\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class VehicleModelsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')->label('مدل')->searchable()->sortable(),
                TextColumn::make('make.name')->label('سازنده')->sortable(),
                TextColumn::make('years_count')->counts('years')->label('سال‌ها')->numeric(locale: 'fa'),
                TextColumn::make('trims_count')->counts('trims')->label('تیپ‌ها')->numeric(locale: 'fa'),
            ])
            ->recordActions([EditAction::make()])
            ->toolbarActions([BulkActionGroup::make([DeleteBulkAction::make()])]);
    }
}
