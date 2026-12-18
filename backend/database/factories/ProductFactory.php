<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductFactory extends Factory
{
    protected $model = Product::class;

    public function definition(): array
    {
        $name = fake()->unique()->words(3, true);

        return [
            'category_id' => CategoryFactory::new(),
            'brand_id' => BrandFactory::new(),
            'name' => $name,
            'slug' => str_replace(' ', '-', strtolower($name)).'-'.fake()->unique()->numberBetween(1, 99999),
            'part_code' => strtoupper(fake()->unique()->bothify('PC-####-????')),
            'price' => fake()->numberBetween(100_000, 10_000_000),
            'stock_status' => Product::STOCK_CONFIRMED,
            'supply_lead_time_days' => fake()->numberBetween(1, 5),
            'warranty' => fake()->boolean(50),
            'sales_count' => fake()->numberBetween(0, 500),
            'is_active' => true,
        ];
    }
}
