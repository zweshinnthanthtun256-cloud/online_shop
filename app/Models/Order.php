<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Order extends Model
{
    protected $fillable = ['user_id', 'order_number', 'customer_name', 'email', 'phone', 'wallet_phone', 'address', 'city', 'payment_method', 'payment_slip_path', 'payment_reviewed_by', 'payment_reviewed_at', 'status', 'subtotal', 'shipping', 'total', 'items'];

    protected function casts(): array
    {
        return ['items' => 'array', 'subtotal' => 'decimal:2', 'shipping' => 'decimal:2', 'total' => 'decimal:2', 'payment_reviewed_at' => 'datetime'];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'payment_reviewed_by');
    }
}
