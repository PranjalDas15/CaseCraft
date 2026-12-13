<?php

namespace App\Http\Controllers;

use App\Models\Materials;
use App\Models\Phone;
use App\Models\Products;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductsController extends Controller
{
    public function index(Request $request)
    {
        // Default page
        if (! $request->has('page')) {
            return redirect()->to(
                $request->fullUrlWithQuery(['page' => 1])
            );
        }

        // Search
        $search = $request->input('search');

        // Allowed sorting keys
        $allowedSorts = [
            'product',
            'phone',
            'material',
            'color',
            'cost',
            'mrp',
            'selling_price',
            'discount',
            'created_at',
        ];

        $sort = $request->input('sort', 'product');
        $direction = $request->input('direction', 'asc');

        if (! in_array($sort, $allowedSorts, true)) {
            $sort = 'product';
        }

        if (! in_array($direction, ['asc', 'desc'], true)) {
            $direction = 'asc';
        }

        // Selected filters
        $brands = array_values(array_filter(
            (array) $request->input('brand', []),
            fn ($value) => is_string($value) && $value !== ''
        ));

        $materials = array_values(array_filter(
            (array) $request->input('material', []),
            fn ($value) => is_string($value) && $value !== ''
        ));

        // Resolve relationships
        $productModel = new Products;

        $phoneRelation = $productModel->phone();
        $phoneModel = $phoneRelation->getRelated();

        $materialRelation = $productModel->material();
        $materialModel = $materialRelation->getRelated();

        // Base product query
        $productQuery = Products::query()
            ->select('products.*')

            ->leftJoin(
                $phoneModel->getTable().' as phones',
                'phones.'.$phoneRelation->getOwnerKeyName(),
                '=',
                'products.'.$phoneRelation->getForeignKeyName()
            )

            ->leftJoin(
                $materialModel->getTable().' as materials',
                'materials.'.$materialRelation->getOwnerKeyName(),
                '=',
                'products.'.$materialRelation->getForeignKeyName()
            )

            ->with([
                'phone',
                'material',
            ]);

        // Search
        $productQuery->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('products.product_id', 'LIKE', "%{$search}%")
                    ->orWhere('products.product_name', 'LIKE', "%{$search}%")
                    ->orWhere('products.product_desc', 'LIKE', "%{$search}%")
                    ->orWhere('products.color', 'LIKE', "%{$search}%")
                    ->orWhere('products.cost_price', 'LIKE', "%{$search}%")
                    ->orWhere('products.mrp', 'LIKE', "%{$search}%")
                    ->orWhere('products.selling_price', 'LIKE', "%{$search}%")
                    ->orWhere('products.discount_perc', 'LIKE', "%{$search}%")
                    ->orWhere('phones.phone_brand', 'LIKE', "%{$search}%")
                    ->orWhere('phones.model_name', 'LIKE', "%{$search}%")
                    ->orWhere('materials.material_name', 'LIKE', "%{$search}%")
                    ->orWhere('products.created_at', 'LIKE', "%{$search}%");
            });
        });

        // Brand filter
        if (! empty($brands)) {
            $productQuery->whereIn('phones.phone_brand', $brands);
        }

        // Material filter
        if (! empty($materials)) {
            $productQuery->whereIn('products.material_id', $materials);
        }

        // Sorting expressions
        $sortColumns = [
            'product' => "
            CONCAT_WS(
                ' ',
                NULLIF(phones.phone_brand, ''),
                NULLIF(phones.model_name, ''),
                NULLIF(products.product_name, '')
            )
        ",

            'phone' => "
            CONCAT_WS(
                ' ',
                NULLIF(phones.phone_brand, ''),
                NULLIF(phones.model_name, '')
            )
        ",

            'material' => 'materials.material_name',

            'color' => 'products.color',

            'cost' => 'products.cost_price',

            'mrp' => 'products.mrp',

            'selling_price' => 'products.selling_price',

            'discount' => 'products.discount_perc',

            'created_at' => 'products.created_at',
        ];

        $products = $productQuery
            ->orderByRaw($sortColumns[$sort].' '.$direction)
            ->orderBy('products.product_id', 'asc')
            ->paginate(10)
            ->withQueryString();

        // Filter options
        $phones = Phone::query()
            ->whereNotNull('phone_brand')
            ->where('phone_brand', '<>', '')
            ->distinct()
            ->orderBy('phone_brand')
            ->pluck('phone_brand');

        $materialsList = Materials::select(
            'material_id',
            'material_name'
        )
            ->orderBy('material_name')
            ->get();

        return Inertia::render('products/index', [
            'products' => $products,

            'phones' => $phones,

            'materials' => $materialsList,

            'filters' => [
                'search' => $search,
                'sort' => $sort,
                'direction' => $direction,

                'brand' => $brands,
                'material' => $materials,
            ],
        ]);
    }

    public function show(string $product_id)
    {
        $product = Products::with([
            'material', 'phone',
        ])
            ->where('product_id', $product_id)
            ->firstOrFail();

        $phones = Phone::get();
        $materials = Materials::get();

        return Inertia::render('products/[product_id]/index', [
            'product' => $product,
            'phones' => $phones,
            'materials' => $materials,
        ]);
    }

    public function create()
    {
        $materials = Materials::get();
        $phones = Phone::get();

        return Inertia::render('products/add_product/index', [
            'materials' => $materials,
            'phones' => $phones,
        ]);
    }
}
