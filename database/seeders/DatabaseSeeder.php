<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Modules\User\Models\User;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed dữ liệu mẫu.
     */
    public function run(): void
    {
        // Tạo Admin user
        User::create([
            'name' => 'Admin WIND',
            'email' => 'admin@wind.vn',
            'password' => 'password', // sẽ tự hash nhờ cast
            'role' => 'admin',
            'phone' => '0901234567',
            'business_name' => 'WIND Platform',
        ]);

        // Tạo user thường để test
        User::create([
            'name' => 'Nguyễn Thị Test',
            'email' => 'user@wind.vn',
            'password' => 'password',
            'role' => 'user',
            'phone' => '0909876543',
            'business_name' => 'Doanh nghiệp ABC',
        ]);

        $this->call(DemoDataSeeder::class);
    }
}
