<?php

namespace App\Http\Controllers\Account;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MyOrdersController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Account/Orders', ['orders' => $request->user()->orders()->latest()->paginate(10)->through(fn ($order) => $order->only(['id', 'order_number', 'status', 'payment_method', 'subtotal', 'shipping', 'total', 'items', 'created_at']))]);
    }
}
