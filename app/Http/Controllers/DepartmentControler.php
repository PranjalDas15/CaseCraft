<?php

namespace App\Http\Controllers;

use App\Models\Department;
use Inertia\Inertia;

class DepartmentControler extends Controller
{
    public function index()
    {
        $departments = Department::all();

        return Inertia::render('home/index', [
            'departments' => $departments,
        ]);
    }
}
