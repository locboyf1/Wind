<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes - SPA Catch-All
|--------------------------------------------------------------------------
| Tất cả request (trừ /api/*) sẽ được redirect về app.blade.php
| để React Router xử lý client-side routing.
*/

Route::get('/{any?}', function () {
    return view('app');
})->where('any', '.*');
