<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Inertia\Inertia;

class SuppliersAndPurchasesContoller extends Controller
{
    public function index()
    {
        $inventory = Inventory::with('product')->get();

        return Inertia::render('suppliers_and_purchases/index', [
            'inventory' => $inventory,
        ]);
    }
}
