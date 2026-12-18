<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductVehicleCompatibility;
use App\Models\Supplier;
use App\Models\SupplierProduct;
use App\Models\VehicleMake;
use App\Models\VehicleModel;
use App\Models\VehicleTrim;
use App\Models\VehicleYear;
use Illuminate\Database\Seeder;

/**
 * داده دمو برای توسعه و تست — معیار واقعی قیمت و موجودی نیست.
 */
class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        $makes = [
            'ایران‌خودرو' => [
                'پژو ۲۰۶' => [range(1375, 1403), ['TU3', 'TU5']],
                'پژو پارس' => [range(1378, 1403), ['EF7', 'XU7']],
                'سمند' => [range(1382, 1403), ['EF7', 'XU7', 'LX']],
            ],
            'سایپا' => [
                'پراید' => [range(1372, 1399), []],
                'تیبا ۲' => [range(1390, 1400), []],
                'ساینا' => [range(1395, 1403), ['S', 'S Plus']],
            ],
        ];

        $modelIds = [];
        foreach ($makes as $makeName => $models) {
            $make = VehicleMake::create([
                'name' => $makeName,
                'slug' => str_replace(' ', '-', $makeName),
                'sort_order' => count($modelIds),
            ]);

            foreach ($models as $modelName => [$years, $trims]) {
                $model = VehicleModel::create([
                    'vehicle_make_id' => $make->id,
                    'name' => $modelName,
                    'slug' => str_replace(' ', '-', $modelName),
                ]);

                foreach ($years as $year) {
                    VehicleYear::create(['vehicle_model_id' => $model->id, 'year' => $year]);
                }

                foreach ($trims as $trim) {
                    VehicleTrim::create(['vehicle_model_id' => $model->id, 'name' => $trim]);
                }

                $modelIds[$modelName] = $model->id;
            }
        }

        $categoryIds = [];
        foreach ([
            'قطعات موتور' => 'engine-parts',
            'سیستم ترمز' => 'brake-system',
            'سیستم تعلیق' => 'suspension',
            'سیستم برق' => 'electrical',
            'فیلترها' => 'filters',
            'قطعات بدنه' => 'body-parts',
            'سیستم خنک‌کننده' => 'cooling-system',
        ] as $name => $slug) {
            $category = Category::create([
                'name' => $name,
                'slug' => $slug,
                'sort_order' => count($categoryIds),
            ]);
            $categoryIds[$slug] = $category->id;
        }

        $brandIds = [];
        foreach (['بوش', 'والئو', 'دنسو', 'السا', 'فدرال', 'کی‌بی‌سی'] as $name) {
            $brand = Brand::create(['name' => $name, 'slug' => str_replace(' ', '-', $name)]);
            $brandIds[$name] = $brand->id;
        }

        $products = [
            [
                'category' => 'brake-system', 'brand' => 'بوش', 'name' => 'لنت ترمز جلو پژو ۲۰۶',
                'slug' => 'front-brake-pad-206', 'part_code' => 'BP-206-0986',
                'price' => 1_850_000, 'old_price' => 2_150_000,
                'stock_status' => Product::STOCK_CONFIRMED, 'lead' => 2, 'warranty' => true, 'sales' => 340,
                'models' => ['پژو ۲۰۶'],
            ],
            [
                'category' => 'brake-system', 'brand' => 'کی‌بی‌سی', 'name' => 'دیسک ترمز جلو پژو پارس',
                'slug' => 'front-brake-disc-pars', 'part_code' => 'BD-PRS-1102',
                'price' => 2_950_000, 'old_price' => null,
                'stock_status' => Product::STOCK_CONFIRMED, 'lead' => 3, 'warranty' => true, 'sales' => 180,
                'models' => ['پژو پارس', 'سمند'],
            ],
            [
                'category' => 'filters', 'brand' => 'السا', 'name' => 'فیلتر روغن سمند EF7',
                'slug' => 'oil-filter-samand-ef7', 'part_code' => 'OF-EF7-2205',
                'price' => 320_000, 'old_price' => null,
                'stock_status' => Product::STOCK_CONFIRMED, 'lead' => 1, 'warranty' => false, 'sales' => 620,
                'models' => ['سمند', 'پژو پارس'],
            ],
            [
                'category' => 'suspension', 'brand' => 'والئو', 'name' => 'کمک فنر جلو رانا پلاس',
                'slug' => 'front-shock-runna', 'part_code' => 'SH-RNA-4410',
                'price' => 4_800_000, 'old_price' => 5_400_000,
                'stock_status' => Product::STOCK_ON_REQUEST, 'lead' => null, 'warranty' => true, 'sales' => 95,
                'models' => [],
            ],
            [
                'category' => 'engine-parts', 'brand' => 'دنسو', 'name' => 'تسمه تایم پژو پارس XU7',
                'slug' => 'timing-belt-pars-xu7', 'part_code' => 'TB-PRS-3320',
                'price' => 1_150_000, 'old_price' => null,
                'stock_status' => Product::STOCK_CONFIRMED, 'lead' => 2, 'warranty' => true, 'sales' => 210,
                'models' => ['پژو پارس'],
            ],
            [
                'category' => 'cooling-system', 'brand' => 'فدرال', 'name' => 'واتر پمپ سمند LX',
                'slug' => 'water-pump-samand-lx', 'part_code' => 'WP-SMD-5518',
                'price' => 2_250_000, 'old_price' => null,
                'stock_status' => Product::STOCK_CONFIRMED, 'lead' => 3, 'warranty' => true, 'sales' => 140,
                'models' => ['سمند'],
            ],
        ];

        $supplier = Supplier::create(['name' => 'تأمین‌کننده دمو', 'is_active' => true]);

        foreach ($products as $entry) {
            $product = Product::create([
                'category_id' => $categoryIds[$entry['category']],
                'brand_id' => $brandIds[$entry['brand']],
                'name' => $entry['name'],
                'slug' => $entry['slug'],
                'part_code' => $entry['part_code'],
                'description' => 'قطعه دمو برای توسعه — مشخصات واقعی پس از ثبت کاتالوگ فنی درج می‌شود.',
                'specs' => [['label' => 'دمو', 'value' => 'داده نمایشی']],
                'price' => $entry['price'],
                'old_price' => $entry['old_price'],
                'stock_status' => $entry['stock_status'],
                'supply_lead_time_days' => $entry['lead'],
                'warranty' => $entry['warranty'],
                'sales_count' => $entry['sales'],
                'is_active' => true,
            ]);

            foreach ($entry['models'] as $modelName) {
                ProductVehicleCompatibility::create([
                    'product_id' => $product->id,
                    'vehicle_model_id' => $modelIds[$modelName],
                    'source' => 'catalog',
                ]);
            }

            SupplierProduct::create([
                'supplier_id' => $supplier->id,
                'product_id' => $product->id,
                'purchase_price' => (int) round($entry['price'] * 0.7),
                'declared_stock' => $entry['stock_status'] === Product::STOCK_CONFIRMED ? 25 : 0,
                'supply_lead_time_days' => $entry['lead'] ?? 5,
                'last_inquired_at' => now(),
            ]);
        }
    }
}
