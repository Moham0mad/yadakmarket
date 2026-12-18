<?php

namespace App\Services;

use App\Models\Cart;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class OrderService
{
    public const SHIPPING_METHODS = [
        'peyk' => ['label' => 'پیک (تهران)', 'cost' => 65000],
        'post' => ['label' => 'پست پیشتاز', 'cost' => 89000],
        'tipax' => ['label' => 'تیپاکس', 'cost' => 120000],
    ];

    public const FREE_SHIPPING_THRESHOLD = 5000000;

    public function createFromCart(Cart $cart, array $data, string $idempotencyKey): Order
    {
        return DB::transaction(function () use ($cart, $data, $idempotencyKey) {
            $existing = Order::where('idempotency_key', $idempotencyKey)->first();
            if ($existing) {
                return $existing;
            }

            $items = $cart->items()->with('product')->lockForUpdate()->get();

            if ($items->isEmpty()) {
                throw ValidationException::withMessages([
                    'cart' => 'سبد خرید خالی است.',
                ]);
            }

            foreach ($items as $item) {
                if ($item->product->stock_status === Product::STOCK_UNAVAILABLE) {
                    throw ValidationException::withMessages([
                        'cart' => "قطعه «{$item->product->name}» در حال حاضر قابل سفارش نیست.",
                    ]);
                }
            }

            $subtotal = $items->sum(fn ($item) => $item->product->price * $item->quantity);
            $shipping = $this->resolveShipping($data['shipping_method'], $subtotal);
            $total = $subtotal + $shipping['cost'];

            /** @var Order $order */
            $order = Order::create([
                'code' => 'YM-'.strtoupper(substr(bin2hex(random_bytes(5)), 0, 10)),
                'user_id' => $data['user_id'],
                'status' => Order::STATUS_AWAITING_SUPPLY,
                'subtotal' => $subtotal,
                'discount_amount' => 0,
                'shipping_amount' => $shipping['cost'],
                'total' => $total,
                'shipping_method' => $shipping['label'],
                'receiver_name' => $data['receiver_name'],
                'receiver_mobile' => $data['receiver_mobile'],
                'province' => $data['province'],
                'city' => $data['city'],
                'postal_code' => $data['postal_code'],
                'address_line' => $data['address_line'],
                'idempotency_key' => $idempotencyKey,
            ]);

            foreach ($items as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item->product_id,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->product->price,
                    'supply_status' => Order::STATUS_AWAITING_SUPPLY,
                ]);
            }

            return $order;
        });
    }

    private function resolveShipping(string $method, int $subtotal): array
    {
        $definition = self::SHIPPING_METHODS[$method] ?? null;

        abort_unless($definition !== null, 422, 'روش ارسال نامعتبر است.');

        $cost = $subtotal >= self::FREE_SHIPPING_THRESHOLD ? 0 : $definition['cost'];

        return ['label' => $definition['label'], 'cost' => $cost];
    }
}
