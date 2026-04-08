<?php

use App\Modules\Group\Controllers\GroupController;
use Illuminate\Support\Facades\Route;

Route::prefix('groups')->group(function () {
    Route::get('/', [GroupController::class, 'index']);
});

Route::middleware('auth:sanctum')->prefix('groups')->group(function () {
    Route::get('/my', [GroupController::class, 'myGroups']);
    Route::post('/{id}/join', [GroupController::class, 'join']);
    Route::post('/{id}/leave', [GroupController::class, 'leave']);
});

Route::middleware(['auth:sanctum', 'admin'])->prefix('admin/groups')->group(function () {
    Route::get('/', [GroupController::class, 'adminIndex']);
    Route::post('/', [GroupController::class, 'store']);
    Route::put('/{id}', [GroupController::class, 'update']);
    Route::delete('/{id}', [GroupController::class, 'destroy']);
});
