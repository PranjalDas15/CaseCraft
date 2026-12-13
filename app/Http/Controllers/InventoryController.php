<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use App\Models\Materials;
use App\Models\Phone;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;

class InventoryController extends Controller
{
    public function index(Request $request)
    {
        // Default page
        if (! $request->has('page')) {
            return redirect()->to(
                $request->fullUrlWithQuery(['page' => 1])
            );
        }

        $search = $request->input('search');

        // Allowed sorting keys
        $allowedSorts = [
            'product',
            'cost',
            'quantity',
            'valuation',
            'created_by',
            'created_at',
            'reorder_level',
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

        // Radio filters arrive as arrays from React
        $stockStatus = $request->input('stock_status');
        $stockStatus = is_array($stockStatus)
            ? ($stockStatus[0] ?? null)
            : $stockStatus;

        $createdAt = $request->input('created_at');
        $createdAt = is_array($createdAt)
            ? ($createdAt[0] ?? null)
            : $createdAt;

        $dateFrom = $request->input('date_from');
        $dateTo = $request->input('date_to');

        // Resolve relationships
        $inventoryModel = new Inventory;

        $productRelation = $inventoryModel->product();
        $productModel = $productRelation->getRelated();

        $phoneRelation = $productModel->phone();
        $phoneModel = $phoneRelation->getRelated();

        $userRelation = $inventoryModel->erpUser();
        $userModel = $userRelation->getRelated();

        $employeeRelation = $userModel->employee();
        $employeeModel = $employeeRelation->getRelated();

        // Base inventory query
        $inventoryQuery = Inventory::query()
            ->select('inventory.*')

            ->leftJoin(
                $productModel->getTable().' as products',
                'products.'.$productRelation->getOwnerKeyName(),
                '=',
                'inventory.'.$productRelation->getForeignKeyName()
            )

            ->leftJoin(
                $phoneModel->getTable().' as phones',
                'phones.'.$phoneRelation->getOwnerKeyName(),
                '=',
                'products.'.$phoneRelation->getForeignKeyName()
            )

            ->leftJoin(
                $userModel->getTable().' as erp_users',
                'erp_users.'.$userRelation->getOwnerKeyName(),
                '=',
                'inventory.'.$userRelation->getForeignKeyName()
            )

            ->leftJoin(
                $employeeModel->getTable().' as employees',
                'employees.'.$employeeRelation->getOwnerKeyName(),
                '=',
                'erp_users.'.$employeeRelation->getForeignKeyName()
            )

            ->with([
                'product.phone',
                'product.material',
                'erpUser.employee',
            ]);

        // Search
        $inventoryQuery->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('inventory.inventory_id', 'LIKE', "%{$search}%")
                    ->orWhere('products.product_name', 'LIKE', "%{$search}%")
                    ->orWhere('phones.phone_brand', 'LIKE', "%{$search}%")
                    ->orWhere('phones.model_name', 'LIKE', "%{$search}%")
                    ->orWhere('products.cost_price', 'LIKE', "%{$search}%")
                    ->orWhere('inventory.quantity', 'LIKE', "%{$search}%")
                    ->orWhere('employees.first_name', 'LIKE', "%{$search}%")
                    ->orWhere('employees.last_name', 'LIKE', "%{$search}%")
                    ->orWhere('erp_users.username', 'LIKE', "%{$search}%")
                    ->orWhere('inventory.created_at', 'LIKE', "%{$search}%");
            });
        });

        // Brand filter
        if (! empty($brands)) {
            $inventoryQuery->whereIn('phones.phone_brand', $brands);
        }

        // Material filter
        if (! empty($materials)) {
            $inventoryQuery->whereIn('products.material_id', $materials);
        }

        // Stock status filter
        if ($stockStatus === 'healthy') {
            $inventoryQuery->whereColumn(
                'inventory.quantity',
                '>',
                'inventory.reorder_level'
            );
        } elseif ($stockStatus === 'low') {
            $inventoryQuery
                ->where('inventory.quantity', '>', 0)
                ->whereColumn(
                    'inventory.quantity',
                    '<=',
                    'inventory.reorder_level'
                );
        } elseif ($stockStatus === 'out') {
            $inventoryQuery->where('inventory.quantity', 0);
        }

        // Stock added date filter
        if ($createdAt === 'today') {
            $inventoryQuery->whereDate(
                'inventory.created_at',
                Carbon::today()
            );
        } elseif ($createdAt === '7_days') {
            $inventoryQuery->whereBetween('inventory.created_at', [
                Carbon::now()->subDays(6)->startOfDay(),
                Carbon::now()->endOfDay(),
            ]);
        } elseif ($createdAt === '30_days') {
            $inventoryQuery->whereBetween('inventory.created_at', [
                Carbon::now()->subDays(29)->startOfDay(),
                Carbon::now()->endOfDay(),
            ]);
        } elseif ($createdAt === 'custom') {
            if ($dateFrom && $dateTo) {
                $inventoryQuery->whereBetween('inventory.created_at', [
                    Carbon::parse($dateFrom)->startOfDay(),
                    Carbon::parse($dateTo)->endOfDay(),
                ]);
            } elseif ($dateFrom) {
                $inventoryQuery->where(
                    'inventory.created_at',
                    '>=',
                    Carbon::parse($dateFrom)->startOfDay()
                );
            } elseif ($dateTo) {
                $inventoryQuery->where(
                    'inventory.created_at',
                    '<=',
                    Carbon::parse($dateTo)->endOfDay()
                );
            }
        }

        // Sorting
        $sortColumns = [
            'product' => "
            CONCAT_WS(
                ' ',
                NULLIF(phones.phone_brand, ''),
                NULLIF(phones.model_name, ''),
                NULLIF(products.product_name, '')
            )
        ",

            'cost' => 'products.cost_price',

            'quantity' => 'inventory.quantity',

            'valuation' => '
            (COALESCE(products.cost_price, 0) * inventory.quantity)
        ',

            'created_by' => 'employees.first_name',

            'created_at' => 'inventory.created_at',

            'reorder_level' => '
            CASE
                WHEN inventory.quantity = 0 THEN 2
                WHEN inventory.quantity <= inventory.reorder_level THEN 1
                ELSE 0
            END
        ',
        ];

        $inventory = $inventoryQuery
            ->orderByRaw($sortColumns[$sort].' '.$direction)
            ->orderBy('inventory.inventory_id', 'asc')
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

        return Inertia::render('inventory/index', [
            'inventory' => $inventory,

            'phones' => $phones,

            'materials' => $materialsList,

            'filters' => [
                'search' => $search,
                'sort' => $sort,
                'direction' => $direction,

                'brand' => $brands,
                'stock_status' => $stockStatus,
                'material' => $materials,
                'created_at' => $createdAt,
                'date_from' => $dateFrom,
                'date_to' => $dateTo,
            ],
        ]);
    }

    public function show(string $inventory_id)
    {
        $inventory = Inventory::with([
            'erpUser.employee', 'product.material', 'product.phone',
        ])
            ->where('inventory_id', $inventory_id)
            ->firstOrFail();

        $phones = Phone::get();
        $materials = Materials::get();

        return Inertia::render('inventory/[inventory_id]/index', [
            'inventory' => $inventory,
            'phones' => $phones,
            'materials' => $materials,
        ]);
    }

    public function create()
    {
        $inventory = Inventory::get();

        return Inertia::render('inventory/add_stock/index', [
            'inventory' => $inventory,
        ]);
    }
}
