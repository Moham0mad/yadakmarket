<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class VehicleMake extends Model
{
    protected $fillable = ['name', 'slug', 'sort_order'];

    public function models(): HasMany
    {
        return $this->hasMany(VehicleModel::class);
    }
}
