<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductVehicleCompatibility;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public const SORTS = [
        'cheapest' => ['price', 'asc'],
        'expensive' => ['price', 'desc'],
        'bestselling' => ['sales_count', 'desc'],
        'newest' => ['created_at', 'desc'],
    ];

    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category' => 'nullable|string|exists:categories,slug',
            'brand' => 'nullable|array',
            'brand.*' => 'string|exists:brands,slug',
            'vehicle_model' => 'nullable|integer|exists:vehicle_models,id',
            'vehicle_year' => 'nullable|integer|min:1350|max:1450',
            'vehicle_trim' => 'nullable|integer|exists:vehicle_trims,id',
            'stock' => 'nullable|in:confirmed,on_request',
            'min_price' => 'nullable|integer|min:0',
            'max_price' => 'nullable|integer|min:0',
            'sort' => 'nullable|in:cheapest,expensive,bestselling,newest',
            'per_page' => 'nullable|integer|min:1|max:48',
        ]);

        $query = Product::active()
            ->with(['category:id,name,slug', 'brand:id,name,slug']);

        if (isset($validated['category'])) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $validated['category']));
        }

        if (! empty($validated['brand'])) {
            $query->whereHas('brand', fn ($q) => $q->whereIn('slug', $validated['brand']));
        }

        if (isset($validated['vehicle_model'])) {
            $query->whereHas('compatibilities', function ($q) use ($validated) {
                $q->where('vehicle_model_id', $validated['vehicle_model'])
                    ->where(function ($q2) use ($validated) {
                        $q2->whereNull('vehicle_year_id');
                        if (isset($validated['vehicle_year'])) {
                            $q2->orWhereHas('year', fn ($y) => $y->where('year', $validated['vehicle_year']));
                        }
                    })
                    ->where(function ($q3) use ($validated) {
                        $q3->whereNull('vehicle_trim_id');
                        if (isset($validated['vehicle_trim'])) {
                            $q3->orWhere('vehicle_trim_id', $validated['vehicle_trim']);
                        }
                    });
            });
        }

        if (isset($validated['stock'])) {
            $query->where('stock_status', $validated['stock']);
        }

        if (isset($validated['min_price'])) {
            $query->where('price', '>=', $validated['min_price']);
        }

        if (isset($validated['max_price'])) {
            $query->where('price', '<=', $validated['max_price']);
        }

        [$column, $direction] = self::SORTS[$validated['sort'] ?? 'bestselling'];
        $query->orderBy($column, $direction);

        $products = $query->paginate($validated['per_page'] ?? 12);

        return response()->json([
            'data' => collect($products->items())->map(fn (Product $product) => $this->serialize($product)),
            'meta' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'total' => $products->total(),
            ],
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $product = Product::active()
            ->with(['category:id,name,slug', 'brand:id,name,slug', 'images', 'compatibilities.vehicleModel.make', 'compatibilities.year', 'compatibilities.trim'])
            ->where('slug', $slug)
            ->firstOrFail();

        $related = Product::active()
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->limit(8)
            ->get()
            ->map(fn (Product $item) => $this->serialize($item));

        return response()->json([
            'data' => $this->serialize($product, detailed: true),
            'related' => $related,
        ]);
    }

    public function serialize(Product $product, bool $detailed = false): array
    {
        $base = [
            'id' => $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'brand' => $product->brand->name,
            'category' => $product->category->name,
            'part_code' => $product->part_code,
            'price' => $product->price,
            'old_price' => $product->old_price,
            'stock_status' => $product->stock_status,
            'lead_time_days' => $product->supply_lead_time_days,
            'warranty' => $product->warranty,
        ];

        if (! $detailed) {
            return $base;
        }

        return $base + [
            'description' => $product->description,
            'specs' => $product->specs,
            'sales_count' => $product->sales_count,
            'compatible_vehicles' => $product->compatibilities->map(fn (ProductVehicleCompatibility $compatibility) => [
                'make' => $compatibility->vehicleModel->make->name,
                'model' => $compatibility->vehicleModel->name,
                'year' => $compatibility->year?->year,
                'trim' => $compatibility->trim?->name,
                'source' => $compatibility->source,
            ]),
        ];
    }
}
