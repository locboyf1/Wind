<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Đăng ký tất cả Module ServiceProviders.
     * Mỗi module tự chứa routes, controllers, services, repositories.
     */
    public function register(): void
    {
        // === Module Providers ===
        $this->app->register(\App\Modules\User\UserServiceProvider::class);
        $this->app->register(\App\Modules\Course\CourseServiceProvider::class);
        $this->app->register(\App\Modules\News\NewsServiceProvider::class);
        $this->app->register(\App\Modules\Group\GroupServiceProvider::class);
        $this->app->register(\App\Modules\Expert\ExpertServiceProvider::class);
        $this->app->register(\App\Modules\CRM\CRMServiceProvider::class);
        $this->app->register(\App\Modules\AI\AIServiceProvider::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
