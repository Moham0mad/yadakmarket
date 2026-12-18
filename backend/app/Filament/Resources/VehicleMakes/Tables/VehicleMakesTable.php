<?php

namespace App\Filament\Resources\VehicleMakes\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class VehicleMakesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')->label('سازنده')->searchable()->sortable(),
                TextColumn::make('models_count')->counts('models')->label('تعداد مدل')->numeric(locale: 'fa'),
                TextColumn::make('sort_order')->label('ترتیب'),
            ])
            ->recordActions([EditAction::make()])
            ->toolbarActions([BulkActionGroup::make([DeleteBulkAction::make()])]);
    }
}
