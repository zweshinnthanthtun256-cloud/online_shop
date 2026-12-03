<?php

use App\Http\Controllers\Account\MyOrdersController;
use App\Http\Controllers\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Auth\CustomerAuthController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\StorefrontController;
use Illuminate\Support\Facades\Route;

Route::get('/', [StorefrontController::class, 'index'])->name('home');
Route::middleware('guest')->group(function () {
    Route::get('/login', [CustomerAuthController::class, 'login'])->name('login');
    Route::post('/login', [CustomerAuthController::class, 'authenticate'])->middleware('throttle:5,1')->name('login.store');
    Route::get('/register', [CustomerAuthController::class, 'register'])->name('register');
    Route::post('/register', [CustomerAuthController::class, 'create'])->middleware('throttle:5,1')->name('register.store');
});
Route::middleware('auth')->group(function () {
    Route::post('/logout', [CustomerAuthController::class, 'logout'])->name('logout');
    Route::get('/account/orders', [MyOrdersController::class, 'index'])->name('account.orders');
    Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout');
    Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');
    Route::get('/order-confirmation/{order}', [CheckoutController::class, 'show'])->name('orders.show');
});

Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login', [AdminOrderController::class, 'login'])->name('login');
    Route::post('/login', [AdminOrderController::class, 'authenticate'])->name('authenticate');
    Route::middleware(['auth', 'admin'])->group(function () {
        Route::get('/', [AdminOrderController::class, 'index'])->name('orders');
        Route::get('/orders/{order}/slip', [AdminOrderController::class, 'slip'])->name('orders.slip');
        Route::patch('/orders/{order}/status', [AdminOrderController::class, 'updateStatus'])->name('orders.status');
        Route::post('/logout', [AdminOrderController::class, 'logout'])->name('logout');
    });
});
