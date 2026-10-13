<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Inertia\Inertia;

class InventoryController extends Controller
{
    public function index()
    {
        $inventory = Inventory::with('product')->get();

        return Inertia::render('inventory/index', [
            'inventory' => $inventory,
        ]);
    }
}
