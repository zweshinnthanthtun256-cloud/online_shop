<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

class OrderController extends Controller
{
    public function login(): Response|RedirectResponse
    {
        return Auth::user()?->is_admin ? redirect()->route('admin.orders') : Inertia::render('Admin/Login');
    }

    public function authenticate(Request $request): RedirectResponse
    {
        $credentials = $request->validate(['email' => ['required', 'email'], 'password' => ['required', 'string']]);
        if (Auth::attempt($credentials, $request->boolean('remember')) && $request->user()->is_admin) {
            $request->session()->regenerate();

            return redirect()->intended(route('admin.orders'));
        }
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return back()->withErrors(['email' => 'The provided sign-in details were not recognized.']);
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login');
    }

    public function index(): Response
    {
        $orders = Order::with('reviewer:id,name')->latest()->paginate(20);
        $orders->getCollection()->transform(fn ($order) => [...$order->toArray(), 'slip_url' => $order->payment_slip_path ? route('admin.orders.slip', $order) : null]);

        return Inertia::render('Admin/Orders', ['orders' => $orders, 'summary' => ['total' => Order::count(), 'awaiting_review' => Order::where('status', 'Payment review')->count(), 'paid_value' => Order::whereIn('status', ['Paid', 'Preparing order', 'Shipped', 'Completed'])->sum('total')]]);
    }

    public function updateStatus(Request $request, Order $order): RedirectResponse
    {
        $data = $request->validate(['status' => ['required', 'in:Paid,Invalid slip,Order received,Preparing order,Shipped,Completed,Cancelled']]);
        $reviewed = in_array($data['status'], ['Paid', 'Invalid slip'], true);
        $changes = ['status' => $data['status']];
        if ($reviewed) {
            $changes['payment_reviewed_by'] = $request->user()->id;
            $changes['payment_reviewed_at'] = now();
        }
        $order->update($changes);

        return back()->with('success', 'Order status updated.');
    }

    public function slip(Order $order): SymfonyResponse
    {
        abort_unless($order->payment_slip_path, 404);

        return Storage::disk('local')->response($order->payment_slip_path);
    }
}
