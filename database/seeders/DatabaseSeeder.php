<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Starter product catalog only; customer orders and administrator accounts are never seeded.
        $catalog = [
            ['The Rosie Heel', 'Heels', 148, 'BEST SELLER', 'Considered comfort with a little lift.', 'photo-1543163521-1bf539c55dd2'],
            ['Sunday Mary Jane', 'Flats', 118, 'NEW', 'Soft structure for every day.', 'photo-1490481651871-ab68de25d43d'],
            ['The Sol Sandal', 'Sandals', 126, null, 'A warm-weather constant.', 'photo-1515886657613-9f3515b0c78f'],
            ['Margot Loafer', 'Loafers', 156, 'LIMITED', 'The polished everyday pair.', 'photo-1483985988355-763728e1935b'],
            ['Evening, Softly', 'Heels', 172, 'NEW', 'For nights that stay with you.', 'photo-1539109136881-3be0616acf4b'],
            ['The Almost Flat', 'Flats', 98, null, 'A familiar favorite, reimagined.', 'photo-1490481651871-ab68de25d43d'],
            ['Dune Ankle Boot', 'Boots', 189, 'LIMITED', 'Grounded, with a little edge.', 'photo-1529139574466-a303027c1d8b'],
            ['The Weekend Slide', 'Sandals', 88, null, 'Easy does it.', 'photo-1515886657613-9f3515b0c78f'],
        ];

        foreach ($catalog as [$name, $category, $price, $badge, $description, $photo]) {
            Product::updateOrCreate(['slug' => Str::slug($name)], [
                'name' => $name,
                'category' => $category,
                'description' => $description,
                'price' => $price,
                'image' => "https://images.unsplash.com/{$photo}?auto=format&fit=crop&w=850&q=85",
                'badge' => $badge,
                'sizes' => [35, 36, 37, 38, 39, 40, 41],
                'colors' => ['Oat', 'Espresso', 'Noir'],
                'is_active' => true,
            ]);
        }
    }
}
