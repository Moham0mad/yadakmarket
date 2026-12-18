<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\CartService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CartController extends Controller
{
    public function __construct(private readonly CartService $carts)
    {
    }

    public function show(Request $request): JsonResponse
    {
        $cart = $this->carts->resolve($this->token($request));

        return response()->json(['data' => $this->carts->summary($cart)]);
    }

    public function add(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'product_id' => 'required|integer|exists:products,id',
            'quantity' => 'nullable|integer|min:1|max:9',
        ]);

        $cart = $this->carts->resolve($this->token($request));
        $this->carts->add($cart, $validated['product_id'], $validated['quantity'] ?? 1);

        return response()->json(['data' => $this->carts->summary($cart)]);
    }

    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'product_id' => 'required|integer',
            'quantity' => 'required|integer|min:1|max:9',
        ]);

        $cart = $this->carts->resolve($this->token($request));
        $this->carts->setQuantity($cart, $validated['product_id'], $validated['quantity']);

        return response()->json(['data' => $this->carts->summary($cart)]);
    }

    public function remove(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'product_id' => 'required|integer',
        ]);

        $cart = $this->carts->resolve($this->token($request));
        $this->carts->remove($cart, $validated['product_id']);

        return response()->json(['data' => $this->carts->summary($cart)]);
    }

    private function token(Request $request): string
    {
        $token = $request->header('X-Cart-Token');

        if (! $token || ! preg_match('/^[0-9a-f-]{36}$/i', $token)) {
            return CartService::newToken();
        }

        return $token;
    }
}
