<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EmployeesController;
use App\Http\Controllers\InventoryController;
use Illuminate\Support\Facades\Route;

// Dashboard Routes
Route::get('/', [DashboardController::class, 'index']);

// Inventort Routes
Route::get('/inventory', [InventoryController::class, 'index']);

// Employees Routes
Route::get('/employees', [EmployeesController::class, 'index'])
    ->name('employees.index');

// Add Employee
Route::get('/employees/add_employee', [EmployeesController::class, 'create'])
    ->name('employees.create');

Route::post('/employees', [EmployeesController::class, 'store'])
    ->name('employees.store');

// Single Employee Routes
Route::get('/employees/{emp_id}', [EmployeesController::class, 'show'])
    ->name('employees.show');

// Update and edit employee
Route::get('/employees/{emp_id}/update', [EmployeesController::class, 'edit'])
    ->name('employees.edit');

Route::patch('/employees/{emp_id}', [EmployeesController::class, 'update'])
    ->name('employees.update');

// Route::middleware(['auth', 'verified'])->group(function () {
//     Route::get('/', 'home');
// });

require __DIR__.'/settings.php';
