<?php

use App\Modules\User\Controllers\AuthController;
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
