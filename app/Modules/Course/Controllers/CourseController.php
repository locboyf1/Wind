<?php

namespace App\Modules\Course\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Course\Services\CourseService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    protected CourseService $courseService;

    public function __construct(CourseService $courseService)
    {
        $this->courseService = $courseService;
    }

    /**
     * GET /api/courses - Danh sách khóa học (public)
     */
    public function index(Request $request): JsonResponse
    {
        $perPage = $request->input('per_page', 12);
        $courses = $this->courseService->getPublishedCourses($perPage);

        return response()->json($courses);
    }

    /**
     * GET /api/courses/{slug} - Chi tiết khóa học (public)
     */
    public function show(string $slug): JsonResponse
    {
        $course = $this->courseService->getCourseBySlug($slug);

        if (!$course) {
            return response()->json(['message' => 'Không tìm thấy khóa học.'], 404);
        }

        return response()->json(['course' => $course]);
    }

    /**
     * GET /api/admin/courses - Tất cả khóa học kể cả draft (admin)
     */
    public function adminIndex(Request $request): JsonResponse
    {
        $perPage = $request->input('per_page', 15);
        $courses = $this->courseService->getAllCourses($perPage);

        return response()->json($courses);
    }

    /**
     * POST /api/admin/courses - Tạo khóa học mới (admin)
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'content' => 'nullable|string',
            'thumbnail' => 'nullable|string',
            'price' => 'nullable|numeric|min:0',
            'instructor_name' => 'nullable|string|max:255',
            'status' => 'nullable|in:draft,published,archived',
        ]);

        $course = $this->courseService->createCourse($validated);

        return response()->json([
            'message' => 'Tạo khóa học thành công!',
            'course' => $course,
        ], 201);
    }

    /**
     * PUT /api/admin/courses/{id} - Cập nhật khóa học (admin)
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'content' => 'nullable|string',
            'thumbnail' => 'nullable|string',
            'price' => 'nullable|numeric|min:0',
            'instructor_name' => 'nullable|string|max:255',
            'status' => 'nullable|in:draft,published,archived',
        ]);

        $course = $this->courseService->updateCourse($id, $validated);

        if (!$course) {
            return response()->json(['message' => 'Không tìm thấy khóa học.'], 404);
        }

        return response()->json([
            'message' => 'Cập nhật thành công!',
            'course' => $course,
        ]);
    }

    /**
     * DELETE /api/admin/courses/{id} - Soft delete (admin)
     */
    public function destroy(int $id): JsonResponse
    {
        $deleted = $this->courseService->deleteCourse($id);

        if (!$deleted) {
            return response()->json(['message' => 'Không tìm thấy khóa học.'], 404);
        }

        return response()->json(['message' => 'Đã xóa khóa học.']);
    }
}
