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
        $employees = Employees::with([
            'employment.jobTitle.department',
            'employment.empStatus',
        ])->get();
        $inventory = Inventory::with('product.phone')->get();
        $products = Products::with(['phone', 'material'])->get();

        return Inertia::render('home/index', [
            'employees' => $employees,
            'inventory' => $inventory,
            'products' => $products,
        ]);
    }
}
