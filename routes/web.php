<?php

use App\Http\Controllers\ActivityLogsController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EmployeesController;
use App\Http\Controllers\FinanceAndPayrollController;
use App\Http\Controllers\InventoryController;
use App\Http\Controllers\ProductsController;
use App\Http\Controllers\ReportsController;
use App\Http\Controllers\RolesAndPermissionsController;
use App\Http\Controllers\SalesAndOrdersController;
use App\Http\Controllers\Settings\ProfileController;
use App\Http\Controllers\SuppliersAndPurchasesContoller;
use Illuminate\Support\Facades\Route;

// Login Routes
Route::middleware('guest')->group(function () {

    Route::get('/login', [LoginController::class, 'index'])
        ->name('login');

    Route::post('/login', [LoginController::class, 'login'])
        ->name('login.store');

});

Route::post('/logout', [LoginController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');

// ADMIN - username:admin - pass: admin123
// EMPLOYEE - username:emp_id - pass: yyyymmddFirstName

Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard Routes
    Route::get('/', [DashboardController::class, 'index']);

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

    Route::patch('/employees/{emp_id}/update', [EmployeesController::class, 'update'])
        ->name('employees.update');

    Route::patch('/employees/{emp_id}/update_salary', [EmployeesController::class, 'updateSalary'])
        ->name('employees.updateSalary');

    Route::patch('/employees/{emp_id}/status', [EmployeesController::class, 'updateStatus'])
        ->name('employees.update');

    Route::delete('/employees/{emp_id}', [EmployeesController::class, 'destroy'])
        ->name('employees.destroy');

    // Products Routes
    Route::get('/products', [ProductsController::class, 'index']);
    Route::get('/products/add_product', [ProductsController::class, 'create']);
    Route::get('/products/{product_id}', [ProductsController::class, 'show']);

    // Inventory Routes
    Route::get('/inventory', [InventoryController::class, 'index']);
    Route::get('/inventory/add_stock', [InventoryController::class, 'create'])
        ->name('inventory.create');
    Route::get('/inventory/{inventory_id}', [InventoryController::class, 'show'])
        ->name('inventory.show');

    // Suppliers and Purchases Routes
    Route::get('/suppliers_and_purchases', [SuppliersAndPurchasesContoller::class, 'index']);

    // Sales & Orders Routes
    Route::get('/sales_and_orders', [SalesAndOrdersController::class, 'index']);

    // Finance & Payroll Routes
    Route::get('/finance_and_payroll', [FinanceAndPayrollController::class, 'index']);

    // Reports Routes
    Route::get('/reports', [ReportsController::class, 'index']);

    // Roles & Permissions Routes
    Route::get('/roles_and_permissions', [RolesAndPermissionsController::class, 'index']);

    // Activity Logs Routes
    Route::get('/activity_logs', [ActivityLogsController::class, 'index']);

    // Profile Routes
    Route::get('/profile', [ProfileController::class, 'index']);

    // About Routes
    Route::inertia('/about', 'about/index')->name('about');
});
// Route::middleware(['auth', 'verified'])->group(function () {
//     Route::get('/', 'home');
// });
