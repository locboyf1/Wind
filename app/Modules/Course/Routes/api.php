<?php

use App\Modules\Course\Controllers\CourseController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::prefix('courses')->group(function () {
    Route::get('/', [CourseController::class, 'index']);
    Route::get('/{slug}', [CourseController::class, 'show']);
});

// Admin routes (cần đăng nhập + quyền admin)
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin/courses')->group(function () {
    Route::get('/', [CourseController::class, 'adminIndex']);
    Route::post('/', [CourseController::class, 'store']);
    Route::put('/{id}', [CourseController::class, 'update']);
    Route::delete('/{id}', [CourseController::class, 'destroy']);
});
