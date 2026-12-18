<?php

namespace App\Services;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Support\Str;

class CartService
{
    public function resolve(string $token): Cart
    {
        return Cart::firstOrCreate(
            ['token' => $token],
            ['user_id' => auth()->id()],
        );
    }

    public function add(Cart $cart, int $productId, int $quantity): void
    {
        $product = Product::active()->findOrFail($productId);

        abort_if(
            $product->stock_status !== Product::STOCK_CONFIRMED,
            422,
            'این قطعه موجود قطعی نیست و از طریق استعلام سفارش می‌شود.'
        );

        $item = CartItem::where('cart_id', $cart->id)
            ->where('product_id', $product->id)
            ->first();

        if ($item) {
            $item->update(['quantity' => min($item->quantity + $quantity, 9)]);
        } else {
            CartItem::create([
                'cart_id' => $cart->id,
                'product_id' => $product->id,
                'quantity' => min($quantity, 9),
            ]);
        }
    }

    public function setQuantity(Cart $cart, int $productId, int $quantity): void
    {
        $quantity = max(1, min($quantity, 9));

        $updated = CartItem::where('cart_id', $cart->id)
            ->where('product_id', $productId)
            ->update(['quantity' => $quantity]);

        abort_if($updated === 0, 404, 'این قطعه در سبد نیست.');
    }

    public function remove(Cart $cart, int $productId): void
    {
        $deleted = CartItem::where('cart_id', $cart->id)
            ->where('product_id', $productId)
            ->delete();

        abort_if($deleted === 0, 404, 'این قطعه در سبد نیست.');
    }

    public function summary(Cart $cart): array
    {
        $items = $cart->items()->with('product')->get();

        $lines = $items->map(fn (CartItem $item) => [
            'product_id' => $item->product_id,
            'name' => $item->product->name,
            'slug' => $item->product->slug,
            'brand' => $item->product->brand->name,
            'part_code' => $item->product->part_code,
            'price' => $item->product->price,
            'quantity' => $item->quantity,
            'stock_status' => $item->product->stock_status,
            'line_total' => $item->product->price * $item->quantity,
        ]);

        return [
            'token' => $cart->token,
            'items' => $lines,
            'subtotal' => $lines->sum('line_total'),
            'count' => $lines->sum('quantity'),
        ];
    }

    public static function newToken(): string
    {
        return (string) Str::uuid();
    }
}
