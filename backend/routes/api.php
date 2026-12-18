<?php

use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\OtpController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\VehicleController;
use App\Http\Controllers\TorobFeedController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/vehicle-tree', [VehicleController::class, 'tree']);
Route::get('/categories', [VehicleController::class, 'categories']);

Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{slug}', [ProductController::class, 'show']);

Route::get('/torob/status', [TorobFeedController::class, 'status']);
Route::get('/torob/feed.xml', [TorobFeedController::class, 'xml']);
Route::get('/torob/feed.csv', [TorobFeedController::class, 'csv']);

Route::middleware('throttle:5,1')->post('/auth/otp/request', [OtpController::class, 'request']);
Route::middleware('throttle:10,1')->post('/auth/otp/verify', [OtpController::class, 'verify']);

Route::middleware('throttle:60,1')->group(function () {
    Route::get('/cart', [CartController::class, 'show']);
    Route::post('/cart/items', [CartController::class, 'add']);
    Route::patch('/cart/items', [CartController::class, 'update']);
    Route::delete('/cart/items', [CartController::class, 'remove']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', fn (Request $request) => $request->user());
    Route::post('/orders', [OrderController::class, 'store']);
});
