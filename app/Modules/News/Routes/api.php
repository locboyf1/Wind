<?php

use App\Modules\News\Controllers\NewsController;
use Illuminate\Support\Facades\Route;

Route::prefix('news')->group(function () {
    Route::get('/', [NewsController::class, 'index']);
    Route::get('/latest', [NewsController::class, 'latest']);
    Route::get('/{slug}', [NewsController::class, 'show']);
});

Route::middleware(['auth:sanctum', 'admin'])->prefix('admin/news')->group(function () {
    Route::get('/', [NewsController::class, 'adminIndex']);
    Route::post('/', [NewsController::class, 'store']);
    Route::put('/{id}', [NewsController::class, 'update']);
    Route::delete('/{id}', [NewsController::class, 'destroy']);
});
