<?php

namespace App\Modules\Expert\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Expert\Services\ExpertService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ExpertController extends Controller
{
    protected ExpertService $expertService;

    public function __construct(ExpertService $expertService)
    {
        $this->expertService = $expertService;
    }

    public function index(Request $request): JsonResponse
    {
        $field = $request->input('field');
        if ($field) {
            return response()->json($this->expertService->getExpertsByField($field, $request->input('per_page', 12)));
        }
        return response()->json($this->expertService->getActiveExperts($request->input('per_page', 12)));
    }

    public function adminIndex(Request $request): JsonResponse
    {
        return response()->json($this->expertService->getAllExperts($request->input('per_page', 15)));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'field' => 'required|string|max:255',
            'bio' => 'nullable|string',
            'avatar' => 'nullable|string',
            'rating' => 'nullable|numeric|min:0|max:5',
            'status' => 'nullable|in:active,inactive',
        ]);

        return response()->json([
            'message' => 'Thêm chuyên gia thành công!',
            'expert' => $this->expertService->createExpert($validated),
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'field' => 'sometimes|string|max:255',
            'bio' => 'nullable|string',
            'avatar' => 'nullable|string',
            'rating' => 'nullable|numeric|min:0|max:5',
            'status' => 'nullable|in:active,inactive',
        ]);

        $expert = $this->expertService->updateExpert($id, $validated);
        if (!$expert) return response()->json(['message' => 'Không tìm thấy.'], 404);
        return response()->json(['message' => 'Cập nhật thành công!', 'expert' => $expert]);
    }

    public function destroy(int $id): JsonResponse
    {
        if (!$this->expertService->deleteExpert($id)) {
            return response()->json(['message' => 'Không tìm thấy.'], 404);
        }
        return response()->json(['message' => 'Đã xóa chuyên gia.']);
    }
}
