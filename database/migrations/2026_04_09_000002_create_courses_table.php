<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->longText('content')->nullable();
            $table->string('thumbnail')->nullable();
            $table->decimal('price', 12, 0)->default(0); // 0 = FREE
            $table->foreignId('instructor_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('instructor_name')->nullable();
            $table->integer('views_count')->default(0);
            $table->float('rating')->default(0);
            $table->enum('status', ['draft', 'published', 'archived'])->default('draft');
            $table->softDeletes();
            $table->timestamps();
        });

        // Thêm cột vector embedding (768 chiều cho Gemini text-embedding-004)
        DB::statement('ALTER TABLE courses ADD COLUMN embedding vector(768)');
    }

    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};
