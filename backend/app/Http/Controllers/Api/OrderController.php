<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\CartService;
use App\Services\OrderService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class OrderController extends Controller
{
    public function __construct(
        private readonly CartService $carts,
        private readonly OrderService $orders,
    ) {
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'cart_token' => 'required|string|size:36',
            'shipping_method' => 'required|in:peyk,post,tipax',
            'receiver_name' => 'required|string|min:3|max:100',
            'receiver_mobile' => ['required', 'string', 'regex:/^09\d{9}$/'],
            'province' => 'required|string|max:50',
            'city' => 'required|string|max:50',
            'postal_code' => ['required', 'digits:10'],
            'address_line' => 'required|string|min:10|max:1000',
        ]);

        $idempotencyKey = (string) $request->header('Idempotency-Key');

        abort_if(
            $idempotencyKey === '',
            422,
            'هدر Idempotency-Key برای جلوگیری از ثبت سفارش تکراری الزامی است.'
        );

        $cart = $this->carts->resolve($validated['cart_token']);

        $order = $this->orders->createFromCart(
            $cart,
            $validated + ['user_id' => $request->user()->id],
            $idempotencyKey,
        );

        return response()->json([
            'data' => [
                'code' => $order->code,
                'status' => $order->status,
                'subtotal' => $order->subtotal,
                'shipping_amount' => $order->shipping_amount,
                'total' => $order->total,
                'items' => $order->items->map(fn ($item) => [
                    'name' => $item->product->name,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                    'supply_status' => $item->supply_status,
                ]),
            ],
        ], $order->wasRecentlyCreated ? Response::HTTP_CREATED : Response::HTTP_OK);
    }
}
