<?php

namespace App\Modules\Course\Repositories;

use App\Shared\Repositories\BaseRepository;
use App\Modules\Course\Models\Course;

class CourseRepository extends BaseRepository
{
    public function __construct(Course $model)
    {
        parent::__construct($model);
    }

    /**
     * Lấy danh sách khóa học đã published, phân trang.
     */
    public function getPublished(int $perPage = 12)
    {
        return $this->model
            ->where('status', 'published')
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);
    }

    /**
     * Tìm khóa học theo slug.
     */
    public function findBySlug(string $slug): ?Course
    {
        return $this->model->where('slug', $slug)->first();
    }
}
