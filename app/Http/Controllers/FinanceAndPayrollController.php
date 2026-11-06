<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Inertia\Inertia;

class FinanceAndPayrollController extends Controller
{
    public function index()
    {
        $inventory = Inventory::with('product')->get();

        return Inertia::render('finance_and_payrolls/index', [
            'inventory' => $inventory,
        ]);
    }
}
