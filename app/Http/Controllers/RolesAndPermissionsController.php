<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Inertia\Inertia;

class RolesAndPermissionsController extends Controller
{
    public function index()
    {
        $inventory = Inventory::with('product')->get();

        return Inertia::render('roles_and_permissions/index', [
            'inventory' => $inventory,
        ]);
    }
}
