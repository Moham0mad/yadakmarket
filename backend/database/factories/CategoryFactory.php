<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

class CategoryFactory extends Factory
{
    protected $model = Category::class;

    public function definition(): array
    {
        $name = fake()->unique()->words(2, true);

        return [
            'name' => $name,
            'slug' => str_replace(' ', '-', strtolower($name)).'-'.fake()->unique()->numberBetween(1, 9999),
            'is_active' => true,
        ];
    }
}
