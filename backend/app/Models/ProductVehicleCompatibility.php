<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductVehicleCompatibility extends Model
{
    protected $table = 'product_vehicle_compatibility';

    protected $fillable = [
        'product_id', 'vehicle_model_id', 'vehicle_year_id', 'vehicle_trim_id', 'source',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function vehicleModel(): BelongsTo
    {
        return $this->belongsTo(VehicleModel::class, 'vehicle_model_id');
    }

    public function year(): BelongsTo
    {
        return $this->belongsTo(VehicleYear::class, 'vehicle_year_id');
    }

    public function trim(): BelongsTo
    {
        return $this->belongsTo(VehicleTrim::class, 'vehicle_trim_id');
    }
}
