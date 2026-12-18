<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\VehicleMake;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;

class VehicleController extends Controller
{
    public function tree(): JsonResponse
    {
        $data = Cache::remember('api:vehicle-tree', 3600, function () {
            $makes = VehicleMake::query()
                ->with(['models' => fn ($query) => $query->with(['years', 'trims'])->orderBy('sort_order')])
                ->orderBy('sort_order')
                ->get();

            return $makes->map(fn ($make) => [
                'id' => $make->id,
                'name' => $make->name,
                'slug' => $make->slug,
                'models' => $make->models->map(fn ($model) => [
                    'id' => $model->id,
                    'name' => $model->name,
                    'slug' => $model->slug,
                    'years' => $model->years->pluck('year'),
                    'trims' => $model->trims->map(fn ($trim) => [
                        'id' => $trim->id,
                        'name' => $trim->name,
                    ]),
                ]),
            ])->all();
        });

        return response()->json(['data' => $data]);
    }

    public function categories(): JsonResponse
    {
        $categories = Category::where('is_active', true)
            ->orderBy('sort_order')
            ->get(['id', 'name', 'slug', 'icon']);

        return response()->json(['data' => $categories]);
    }
}
