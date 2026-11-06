<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Illuminate\Http\Request;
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
                $q->where(
                    'inventory.inventory_id',
                    'LIKE',
                    "%{$search}%"
                )
                    ->orWhere(
                        'products.product_name',
                        'LIKE',
                        "%{$search}%"
                    )
                    ->orWhere(
                        'phones.phone_brand',
                        'LIKE',
                        "%{$search}%"
                    )
                    ->orWhere(
                        'phones.model_name',
                        'LIKE',
                        "%{$search}%"
                    )
                    ->orWhere(
                        'products.cost_price',
                        'LIKE',
                        "%{$search}%"
                    )
                    ->orWhere(
                        'inventory.quantity',
                        'LIKE',
                        "%{$search}%"
                    )
                    ->orWhere(
                        'employees.first_name',
                        'LIKE',
                        "%{$search}%"
                    )
                    ->orWhere(
                        'employees.last_name',
                        'LIKE',
                        "%{$search}%"
                    )
                    ->orWhere(
                        'erp_users.username',
                        'LIKE',
                        "%{$search}%"
                    )
                    ->orWhere(
                        'inventory.created_at',
                        'LIKE',
                        "%{$search}%"
                    );
            });
        });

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

            // Cost per piece
            'cost' => 'products.cost_price',

            // Inventory quantity
            'quantity' => 'inventory.quantity',

            // Valuation = cost price * quantity
            'valuation' => '
        (COALESCE(products.cost_price, 0) * inventory.quantity)
    ',

            // Employee who created the inventory record
            'created_by' => 'employees.first_name',

            // Inventory creation date
            'created_at' => 'inventory.created_at',

            // Stock status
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

        return Inertia::render('inventory/index', [
            'inventory' => $inventory,

            'filters' => [
                'search' => $search,
                'sort' => $sort,
                'direction' => $direction,
            ],
        ]);
    }
}
