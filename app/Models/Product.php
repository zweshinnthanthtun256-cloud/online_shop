<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = ['name', 'slug', 'category', 'description', 'price', 'image', 'badge', 'sizes', 'colors', 'is_active'];

    protected function casts(): array
    {
        return ['price' => 'decimal:2', 'sizes' => 'array', 'colors' => 'array', 'is_active' => 'boolean'];
    }
}
