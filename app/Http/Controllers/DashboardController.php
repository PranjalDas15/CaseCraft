<?php

namespace App\Http\Controllers;

use App\Models\Employees;
use App\Models\Inventory;
use App\Models\Products;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $employees = Employees::all();
        $inventory = Inventory::with('product.phone')->get();
        $products = Products::all();

        return Inertia::render('home/index', [
            'employees' => $employees,
            'inventory' => $inventory,
            'products' => $products,
        ]);
    }
}
