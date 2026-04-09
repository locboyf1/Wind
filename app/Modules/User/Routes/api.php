<?php

use App\Modules\User\Controllers\AuthController;
use App\Modules\User\Controllers\AdminUserController;
use Illuminate\Support\Facades\Route;

// Routes công khai (không cần đăng nhập)
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});

// Routes cần đăng nhập (Sanctum middleware)
Route::middleware('auth:sanctum')->prefix('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
});

// Admin Routes (Giả định validate admin role ở frontend hoặc middleware thêm nếu có)
Route::middleware(['auth:sanctum'])->prefix('admin/users')->group(function () {
    Route::get('/', [AdminUserController::class, 'index']);
    Route::post('/', [AdminUserController::class, 'store']);
    Route::put('/{id}', [AdminUserController::class, 'update']);
    Route::delete('/{id}', [AdminUserController::class, 'destroy']);
});
