<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    public const STATUS_AWAITING_SUPPLY = 'awaiting_supply_confirmation';
    public const STATUS_CONFIRMED = 'confirmed';
    public const STATUS_CANCELLED = 'cancelled';

    protected $fillable = [
        'code', 'user_id', 'status', 'subtotal', 'discount_amount', 'shipping_amount',
        'total', 'shipping_method', 'receiver_name', 'receiver_mobile', 'province',
        'city', 'postal_code', 'address_line', 'idempotency_key',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
