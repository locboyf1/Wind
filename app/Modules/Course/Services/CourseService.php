<?php

namespace App\Modules\Course\Services;

use App\Jobs\UpdateModelEmbedding;
use App\Modules\Course\Models\Course;
use App\Modules\Course\Repositories\CourseRepository;
use Illuminate\Support\Str;

class CourseService
{
    protected CourseRepository $courseRepository;

    public function __construct(CourseRepository $courseRepository)
    {
        $this->courseRepository = $courseRepository;
    }

    public function getPublishedCourses(int $perPage = 12)
    {
        return $this->courseRepository->getPublished($perPage);
    }

    public function getAllCourses(int $perPage = 15)
    {
        return $this->courseRepository->paginate($perPage);
    }

    public function getCourseBySlug(string $slug): ?Course
    {
        return $this->courseRepository->findBySlug($slug);
    }

    public function getCourseById(int $id): ?Course
    {
        return $this->courseRepository->find($id);
    }

    public function createCourse(array $data): Course
    {
        $data['slug'] = $data['slug'] ?? Str::slug($data['title']);
        $course = $this->courseRepository->create($data);
        if ($course->status === 'published') {
            $textToEmbed = "Khóa học: {$course->title}. Giảng viên: ".($course->instructor_name ?? '').'. '.strip_tags($course->description ?? '').' '.strip_tags($course->content ?? '');
            UpdateModelEmbedding::dispatch(Course::class, $course->id, $textToEmbed);
        }

        return $course;
    }

    public function updateCourse(int $id, array $data): ?Course
    {
        if (isset($data['title']) && ! isset($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }
        $course = $this->courseRepository->update($id, $data);

        if ($course && $course->status === 'published') {
            $textToEmbed = "Khóa học: {$course->title}. Giảng viên: ".($course->instructor_name ?? '').'. '.strip_tags($course->description ?? '').' '.strip_tags($course->content ?? '');
            UpdateModelEmbedding::dispatch(Course::class, $course->id, $textToEmbed);
        }

        return $course;
    }

    public function deleteCourse(int $id): bool
    {
        return $this->courseRepository->delete($id);
    }
}
