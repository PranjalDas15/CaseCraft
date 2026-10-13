<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\InventoryController;
use Illuminate\Support\Facades\Route;

Route::get('/', [DashboardController::class, 'index']);
Route::get('/inventory', [InventoryController::class, 'index']);
Route::get('/employees', [EmployeeController::class, 'index']);

// Route::middleware(['auth', 'verified'])->group(function () {
//     Route::get('/', 'home');
// });

require __DIR__.'/settings.php';
