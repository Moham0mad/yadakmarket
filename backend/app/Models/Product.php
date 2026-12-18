<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    use HasFactory;

    public const STOCK_CONFIRMED = 'confirmed';
    public const STOCK_ON_REQUEST = 'on_request';
    public const STOCK_UNAVAILABLE = 'unavailable';

    protected $fillable = [
        'category_id', 'brand_id', 'name', 'slug', 'part_code', 'description', 'specs',
        'price', 'old_price', 'stock_status', 'supply_lead_time_days', 'warranty',
        'sales_count', 'is_active',
    ];

    protected $casts = [
        'specs' => 'array',
        'warranty' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function brand(): BelongsTo
    {
        return $this->belongsTo(Brand::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(ProductImage::class);
    }

    public function compatibilities(): HasMany
    {
        return $this->hasMany(ProductVehicleCompatibility::class);
    }

    public function supplierProducts(): HasMany
    {
        return $this->hasMany(SupplierProduct::class);
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }
}
