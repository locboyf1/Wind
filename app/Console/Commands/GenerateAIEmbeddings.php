<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use App\Jobs\UpdateModelEmbedding;

class GenerateAIEmbeddings extends Command
{
    protected $signature = 'ai:embed-all';
    protected $description = 'Quét toàn bộ Courses và News để tạo Vector Embedding cho AI';

    public function handle()
    {
        $this->info('Bắt đầu đẩy dữ liệu vào hàng đợi Embedding...');

        // 1. Cụm Khóa học
        $courses = DB::table('courses')->get();
        $this->info("Đang xử lý " . $courses->count() . " khóa học...");
        foreach ($courses as $course) {
            $text = "Khóa học: {$course->title}. Mô tả: {$course->description}. Nội dung: " . strip_tags($course->content);
            UpdateModelEmbedding::dispatch('App\Modules\Course\Models\Course', $course->id, $text);
        }

        // 2. Cụm Tin tức
        $news = DB::table('news')->get();
        $this->info("Đang xử lý " . $news->count() . " tin tức...");
        foreach ($news as $item) {
            $excerpt = $item->excerpt ?? '';
            $text = "Tin tức: {$item->title}. Tóm tắt: {$excerpt}. Nội dung: " . strip_tags($item->content);
            UpdateModelEmbedding::dispatch('App\Modules\News\Models\News', $item->id, $text);
        }

        $this->info('Đã đẩy toàn bộ dữ liệu vào Queue! Hãy đảm bảo bạn đang chạy [php artisan queue:work].');
    }
}
