<?php

namespace App\Http\Controllers;

use App\Models\Employees;
use App\Models\Salaries;
use Inertia\Inertia;

class EmployeeController extends Controller
{
    public function index()
    {
        $employees = Employees::with([
            'jobTitle',
            'empStatus',
        ])->get();
        $salaries = Salaries::all();

        return Inertia::render('employees/index', [
            'employees' => $employees,
            'salaries' => $salaries,
        ]);
    }
}
