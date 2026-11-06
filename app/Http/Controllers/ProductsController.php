<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Inertia\Inertia;

class ProductsController extends Controller
{
    public function index()
    {
        $inventory = Inventory::with('product')->get();

        return Inertia::render('products/index', [
            'inventory' => $inventory,
        ]);
    }
}
