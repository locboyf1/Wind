<?php

namespace App\Modules\News\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\News\Services\NewsService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NewsController extends Controller
{
    protected NewsService $newsService;

    public function __construct(NewsService $newsService)
    {
        $this->newsService = $newsService;
    }

    public function index(Request $request): JsonResponse
    {
        $perPage = $request->input('per_page', 12);
        return response()->json($this->newsService->getPublishedNews($perPage));
    }

    public function latest(): JsonResponse
    {
        return response()->json(['news' => $this->newsService->getLatestNews(3)]);
    }

    public function show(string $slug): JsonResponse
    {
        $news = $this->newsService->getNewsBySlug($slug);
        if (!$news) {
            return response()->json(['message' => 'Không tìm thấy bài viết.'], 404);
        }
        return response()->json(['news' => $news]);
    }

    public function adminIndex(Request $request): JsonResponse
    {
        return response()->json($this->newsService->getAllNews($request->input('per_page', 15)));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'nullable|string',
            'content' => 'nullable|string',
            'thumbnail' => 'nullable|string',
            'published_at' => 'nullable|date',
            'status' => 'nullable|in:draft,published,archived',
        ]);
        $validated['author_id'] = $request->user()->id;

        return response()->json([
            'message' => 'Tạo bài viết thành công!',
            'news' => $this->newsService->createNews($validated),
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'excerpt' => 'nullable|string',
            'content' => 'nullable|string',
            'thumbnail' => 'nullable|string',
            'published_at' => 'nullable|date',
            'status' => 'nullable|in:draft,published,archived',
        ]);

        $news = $this->newsService->updateNews($id, $validated);
        if (!$news) {
            return response()->json(['message' => 'Không tìm thấy bài viết.'], 404);
        }
        return response()->json(['message' => 'Cập nhật thành công!', 'news' => $news]);
    }

    public function destroy(int $id): JsonResponse
    {
        if (!$this->newsService->deleteNews($id)) {
            return response()->json(['message' => 'Không tìm thấy bài viết.'], 404);
        }
        return response()->json(['message' => 'Đã xóa bài viết.']);
    }
}
