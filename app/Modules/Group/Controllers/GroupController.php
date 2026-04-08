<?php

namespace App\Modules\Group\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Group\Services\GroupService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GroupController extends Controller
{
    protected GroupService $groupService;

    public function __construct(GroupService $groupService)
    {
        $this->groupService = $groupService;
    }

    public function index(Request $request): JsonResponse
    {
        return response()->json($this->groupService->getActiveGroups($request->input('per_page', 12)));
    }

    public function myGroups(Request $request): JsonResponse
    {
        return response()->json([
            'groups' => $this->groupService->getUserGroups($request->user()->id),
        ]);
    }

    public function join(Request $request, int $id): JsonResponse
    {
        $joined = $this->groupService->joinGroup($id, $request->user()->id);
        if (!$joined) {
            return response()->json(['message' => 'Không thể tham gia nhóm (đã là thành viên hoặc nhóm không tồn tại).'], 422);
        }
        return response()->json(['message' => 'Đã tham gia nhóm thành công!']);
    }

    public function leave(Request $request, int $id): JsonResponse
    {
        $this->groupService->leaveGroup($id, $request->user()->id);
        return response()->json(['message' => 'Đã rời nhóm.']);
    }

    // Admin
    public function adminIndex(Request $request): JsonResponse
    {
        return response()->json($this->groupService->getAllGroups($request->input('per_page', 15)));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|string',
            'status' => 'nullable|in:active,archived',
        ]);
        $validated['creator_id'] = $request->user()->id;

        return response()->json([
            'message' => 'Tạo nhóm thành công!',
            'group' => $this->groupService->createGroup($validated),
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|string',
            'status' => 'nullable|in:active,archived',
        ]);

        $group = $this->groupService->updateGroup($id, $validated);
        if (!$group) return response()->json(['message' => 'Không tìm thấy nhóm.'], 404);
        return response()->json(['message' => 'Cập nhật thành công!', 'group' => $group]);
    }

    public function destroy(int $id): JsonResponse
    {
        if (!$this->groupService->deleteGroup($id)) {
            return response()->json(['message' => 'Không tìm thấy nhóm.'], 404);
        }
        return response()->json(['message' => 'Đã xóa nhóm.']);
    }
}
