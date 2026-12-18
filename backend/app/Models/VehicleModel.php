<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class VehicleModel extends Model
{
    protected $fillable = ['vehicle_make_id', 'name', 'slug', 'sort_order'];

    public function make(): BelongsTo
    {
        return $this->belongsTo(VehicleMake::class, 'vehicle_make_id');
    }

    public function years(): HasMany
    {
        return $this->hasMany(VehicleYear::class);
    }

    public function trims(): HasMany
    {
        return $this->hasMany(VehicleTrim::class);
    }
}
