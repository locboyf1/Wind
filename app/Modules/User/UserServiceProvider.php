<?php

namespace App\Modules\User;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;

class UserServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // Bind Repository vào container
        $this->app->bind(
            \App\Modules\User\Repositories\UserRepository::class,
            \App\Modules\User\Repositories\UserRepository::class
        );
    }

    public function boot(): void
    {
        // Load routes riêng của module User
        Route::prefix('api')
            ->middleware('api')
            ->group(__DIR__ . '/Routes/api.php');
    }
}
