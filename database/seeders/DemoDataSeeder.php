<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Modules\Course\Models\Course;
use App\Modules\News\Models\News;
use App\Modules\Group\Models\Group;
use App\Modules\Expert\Models\Expert;
use App\Modules\CRM\Models\Customer;
use App\Modules\User\Models\User;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Courses
        $courses = [
            [
                'title' => 'KHÓA HỌC KINH DOANH CƠ BẢN',
                'description' => 'Khóa học kinh doanh dành cho người mới bắt đầu.',
                'content' => '<p>Đây là nội dung chi tiết khóa học kinh doanh cơ bản.</p>',
                'thumbnail' => 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'price' => 0,
                'instructor_name' => 'Phan Thị A',
                'views_count' => 120,
                'rating' => 5.0,
                'status' => 'published',
            ],
            [
                'title' => 'Khóa học Marketing cơ bản',
                'description' => 'Tìm hiểu các khái niệm cơ bản về Marketing.',
                'content' => '<p>Nội dung khóa học marketing.</p>',
                'thumbnail' => 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'price' => 0,
                'instructor_name' => 'Bùi Thúy B',
                'views_count' => 95,
                'rating' => 4.8,
                'status' => 'published',
            ],
            [
                'title' => 'Nâng cao kỹ năng quản lý nhân sự',
                'description' => 'Quản trị nhân lực hiện đại cho doanh nghiệp SME.',
                'content' => '<p>Khóa học rất hay về nhân sự.</p>',
                'thumbnail' => 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'price' => 800000,
                'instructor_name' => 'Nguyễn Thị D',
                'views_count' => 155,
                'rating' => 4.9,
                'status' => 'published',
            ]
        ];

        foreach ($courses as $c) {
            $c['slug'] = Str::slug($c['title']);
            Course::create($c);
        }

        // 2. News
        $news = [
            [
                'title' => 'Thúc đẩy chuyển đổi số trong doanh nghiệp do phụ nữ làm chủ',
                'excerpt' => 'Từ các khóa đào tạo trực tiếp nâng cao nhận thức đến hỗ trợ tư vấn...',
                'content' => '<p>Nội dung chi tiết bài viết 1.</p>',
                'thumbnail' => 'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'published_at' => now()->subDays(5),
                'status' => 'published',
            ],
            [
                'title' => 'Chuyển đổi số và AI: Chìa khóa đưa phụ nữ vào sâu tâm điểm ra quyết định',
                'excerpt' => 'Tỷ lệ nữ đại biểu Quốc hội và các cơ quan dân cử ở Việt Nam vài năm gần đây tăng đáng kể...',
                'content' => '<p>Nội dung chi tiết bài viết 2.</p>',
                'thumbnail' => 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'published_at' => now()->subDays(4),
                'status' => 'published',
            ],
            [
                'title' => 'Chuyển đổi số khẳng định vị thế của phụ nữ trong kỷ nguyên mới',
                'excerpt' => 'Với sự phát triển của công nghệ 4.0, giờ đây, nhiều phụ nữ đã chủ động tham gia vào không gian số...',
                'content' => '<p>Nội dung chi tiết bài viết 3.</p>',
                'thumbnail' => 'https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'published_at' => now()->subDays(1),
                'status' => 'published',
            ]
        ];

        foreach ($news as $n) {
            $n['slug'] = Str::slug($n['title']);
            News::create($n);
        }

        // 3. Groups
        $groups = [
            ['name' => 'Bán hàng trên Shopee', 'description' => 'Chia sẻ kĩ năng Shopee', 'status' => 'active', 'members_count' => 1200, 'thumbnail' => 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
            ['name' => 'Nữ chủ SME tuyển dụng', 'description' => 'Nhóm tuyển dụng', 'status' => 'active', 'members_count' => 1000, 'thumbnail' => 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
            ['name' => 'Marketing SME chị em', 'description' => 'Discuss marketing', 'status' => 'active', 'members_count' => 2300, 'thumbnail' => 'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
            ['name' => 'Quản trị nhân sự cho nữ CEO', 'description' => 'HR discuss', 'status' => 'active', 'members_count' => 997, 'thumbnail' => 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
        ];

        foreach ($groups as $g) {
            Group::create($g);
        }

        // 4. Experts
        $experts = [
            ['name' => 'Nguyễn Ngọc Bảo Hân', 'field' => 'Chuyên gia tư vấn pháp lý', 'rating' => 4.9, 'avatar' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', 'status' => 'active'],
            ['name' => 'Nguyễn Hồng Phương', 'field' => 'Chuyên gia Kế toán', 'rating' => 4.7, 'avatar' => 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', 'status' => 'active'],
            ['name' => 'Nguyễn Hà Linh', 'field' => 'Chuyên gia marketing số', 'rating' => 4.6, 'avatar' => 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', 'status' => 'active'],
            ['name' => 'Lê Cao Minh', 'field' => 'Chuyên gia quản trị nhân sự', 'rating' => 4.4, 'avatar' => 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', 'status' => 'active'],
        ];

        foreach ($experts as $e) {
            Expert::create($e);
        }

        // 5. Customers (CRM) cho user test (id: 2)
        $customers = [
            ['user_id' => 2, 'code' => 'KH000001', 'name' => 'Anh Nam - Phú Yên', 'phone' => '093xxxxxxx', 'current_debt' => 0, 'total_sales' => 0],
            ['user_id' => 2, 'code' => 'KH000002', 'name' => 'Chị Hương - Thanh Hóa', 'phone' => '090xxxxxxx', 'current_debt' => 0, 'total_sales' => 0],
            ['user_id' => 2, 'code' => 'KH000003', 'name' => 'Anh Linh - Nghệ An', 'phone' => '098xxxxxxx', 'current_debt' => 0, 'total_sales' => 0],
            ['user_id' => 2, 'code' => 'KH000004', 'name' => 'Chị Nghi - Đà Nẵng', 'phone' => '097xxxxxxx', 'current_debt' => 0, 'total_sales' => 0],
            ['user_id' => 2, 'code' => 'KH000005', 'name' => 'Chị Hậu - Huế', 'phone' => '091xxxxxxx', 'current_debt' => 0, 'total_sales' => 0],
        ];

        foreach ($customers as $c) {
            Customer::create($c);
        }
    }
}
