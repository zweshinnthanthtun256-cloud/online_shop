<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function index(): Response
    {
        $wallets = collect(config('guusan.wallets'))->map(function (array $wallet, string $id) {
            $path = $wallet['qr_image'];
            $isSecureUrl = is_string($path) && str_starts_with($path, 'https://');
            $isPublicImage = is_string($path) && is_file(public_path(ltrim($path, '/')));

            return [
                'id' => $id,
                'name' => $wallet['name'],
                'account_name' => $wallet['account_name'],
                'account_number' => $wallet['account_number'],
                'is_sample' => $wallet['is_sample'],
                'qr_url' => $isSecureUrl ? $path : ($isPublicImage ? asset(ltrim($path, '/')) : null),
                'qr_is_sample' => $wallet['qr_is_sample'],
            ];
        })->values();

        return Inertia::render('Checkout', [
            'wallets' => $wallets,
            'cities' => config('guusan.cities'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'phone' => ['required', 'string', 'max:40'], 'wallet_phone' => ['required_if:payment_method,kbzpay,ayapay,wavepay', 'nullable', 'string', 'max:40'], 'address' => ['required', 'string', 'max:500'],
            'city' => ['required', Rule::in(config('guusan.cities'))], 'payment_method' => ['required', 'in:kbzpay,ayapay,wavepay,cod'],
            'payment_slip' => ['required_if:payment_method,kbzpay,ayapay,wavepay', 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'items' => ['required', 'array', 'min:1', 'max:20'], 'items.*.product_id' => ['required', 'integer', 'exists:products,id'],
            'items.*.size' => ['required', 'string', 'max:5'], 'items.*.color' => ['required', 'string', 'max:40'], 'items.*.quantity' => ['required', 'integer', 'min:1', 'max:10'],
        ]);
        if ($data['payment_method'] !== 'cod' && blank(config("guusan.wallets.{$data['payment_method']}.account_number"))) {
            throw ValidationException::withMessages(['payment_method' => 'This wallet account is not configured yet. Please choose another payment method.']);
        }
        $products = Product::where('is_active', true)->whereIn('id', collect($data['items'])->pluck('product_id'))->get()->keyBy('id');
        foreach ($data['items'] as $index => $item) {
            if (! $products->has($item['product_id'])) {
                throw ValidationException::withMessages(["items.{$index}.product_id" => 'This style is no longer available. Refresh the collection and try again.']);
            }
            $product = $products[$item['product_id']];
            if (! in_array((int) $item['size'], $product->sizes, true)) {
                throw ValidationException::withMessages(["items.{$index}.size" => 'That size is not available for this style.']);
            }
            if (! in_array($item['color'], $product->colors, true)) {
                throw ValidationException::withMessages(["items.{$index}.color" => 'That color is not available for this style.']);
            }
        }
        $items = collect($data['items'])->map(function ($item) use ($products) {
            $product = $products[$item['product_id']];

            return ['product_id' => $product->id, 'name' => $product->name, 'image' => $product->image, 'price' => (float) $product->price, 'size' => $item['size'], 'color' => $item['color'], 'quantity' => $item['quantity']];
        });
        $subtotal = $items->sum(fn ($item) => $item['price'] * $item['quantity']);
        $shipping = $subtotal >= 100 ? 0 : 8;
        $slip = $request->file('payment_slip')?->store('payment-slips', 'local');
        try {
            $order = Order::create(['user_id' => Auth::id(), 'order_number' => 'GS-'.Str::upper(Str::random(8)), 'customer_name' => $request->user()->name, 'email' => $request->user()->email, 'phone' => $data['phone'], 'wallet_phone' => $data['wallet_phone'] ?? null, 'address' => $data['address'], 'city' => $data['city'], 'payment_method' => $data['payment_method'], 'payment_slip_path' => $slip, 'status' => $data['payment_method'] === 'cod' ? 'Order received' : 'Payment review', 'subtotal' => $subtotal, 'shipping' => $shipping, 'total' => $subtotal + $shipping, 'items' => $items->all()]);
        } catch (\Throwable $exception) {
            if ($slip) {
                Storage::disk('local')->delete($slip);
            }
            throw $exception;
        }

        return redirect()->route('orders.show', $order);
    }

    public function show(Order $order): Response
    {
        abort_unless($order->user_id === Auth::id(), 404);

        return Inertia::render('OrderConfirmation', ['order' => $order->only(['order_number', 'status', 'items', 'subtotal', 'shipping', 'total', 'created_at']), 'has_payment_slip' => (bool) $order->payment_slip_path]);
    }
}
