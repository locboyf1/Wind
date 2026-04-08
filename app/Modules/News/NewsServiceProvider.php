<?php

namespace App\Modules\News;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;

class NewsServiceProvider extends ServiceProvider
{
    public function register(): void {}

    public function boot(): void
    {
        Route::prefix('api')
            ->middleware('api')
            ->group(__DIR__ . '/Routes/api.php');
    }
}
