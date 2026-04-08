<?php

use App\Modules\Expert\Controllers\ExpertController;
use Illuminate\Support\Facades\Route;

Route::prefix('experts')->group(function () {
    Route::get('/', [ExpertController::class, 'index']);
});

Route::middleware(['auth:sanctum', 'admin'])->prefix('admin/experts')->group(function () {
    Route::get('/', [ExpertController::class, 'adminIndex']);
    Route::post('/', [ExpertController::class, 'store']);
    Route::put('/{id}', [ExpertController::class, 'update']);
    Route::delete('/{id}', [ExpertController::class, 'destroy']);
});
