<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Inertia\Inertia;

class ReportsController extends Controller
{
    public function index()
    {
        $inventory = Inventory::with('product')->get();

        return Inertia::render('reports/index', [
            'inventory' => $inventory,
        ]);
    }
}
