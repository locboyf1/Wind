<?php

use Illuminate\Support\Facades\Route;
use App\Modules\AI\Controllers\WindyApiController;

Route::prefix('ai')->group(function () {
    Route::post('/chat', [WindyApiController::class, 'chat']);
});
