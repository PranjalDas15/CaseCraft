<?php

namespace App\Http\Controllers;

use App\Models\BaseSalary;
use Inertia\Inertia;

class BaseSalaryControler extends Controller
{
    public function index()
    {
        $base_salaries = BaseSalary::all();

        return Inertia::render('base-salaries/index', [
            'base_salaries' => $base_salaries,
        ]);
    }
}
