<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Inertia\Inertia;

class ActivityLogsController extends Controller
{
    public function index()
    {
        $inventory = Inventory::with('product')->get();

        return Inertia::render('activity_logs/index', [
            'inventory' => $inventory,
        ]);
    }
}
