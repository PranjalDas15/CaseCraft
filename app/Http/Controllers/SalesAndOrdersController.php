<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Inertia\Inertia;

class SalesAndOrdersController extends Controller
{
    public function index()
    {
        $inventory = Inventory::with('product')->get();

        return Inertia::render('sales_and_orders/index', [
            'inventory' => $inventory,
        ]);
    }
}
