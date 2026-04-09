<?php

namespace App\Modules\News\Services;

use App\Jobs\UpdateModelEmbedding;
use App\Modules\News\Models\News;
use App\Modules\News\Repositories\NewsRepository;
use Illuminate\Support\Str;

class NewsService
{
    protected NewsRepository $newsRepository;

    public function __construct(NewsRepository $newsRepository)
    {
        $this->newsRepository = $newsRepository;
    }

    public function getPublishedNews(int $perPage = 12)
    {
        return $this->newsRepository->getPublished($perPage);
    }

    public function getLatestNews(int $limit = 3)
    {
        return $this->newsRepository->getLatest($limit);
    }

    public function getAllNews(int $perPage = 15)
    {
        return $this->newsRepository->paginate($perPage);
    }

    public function getNewsBySlug(string $slug): ?News
    {
        return $this->newsRepository->findBySlug($slug);
    }

    public function getNewsById(int $id): ?News
    {
        return $this->newsRepository->find($id);
    }

    public function createNews(array $data): News
    {
        $data['slug'] = $data['slug'] ?? Str::slug($data['title']);
        $data['published_at'] = $data['published_at'] ?? now();
        $news = $this->newsRepository->create($data);
        if ($news->status === 'published') {
            $textToEmbed = "Tin tức: {$news->title}. Tóm tắt: ".strip_tags($news->excerpt ?? '').' '.strip_tags($news->content ?? '');
            UpdateModelEmbedding::dispatch(News::class, $news->id, $textToEmbed);
        }

        return $news;
    }

    public function updateNews(int $id, array $data): ?News
    {
        if (isset($data['title']) && ! isset($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }
        $news = $this->newsRepository->update($id, $data);

        if ($news && $news->status === 'published') {
            $textToEmbed = "Tin tức: {$news->title}. Tóm tắt: ".strip_tags($news->excerpt ?? '').' '.strip_tags($news->content ?? '');
            UpdateModelEmbedding::dispatch(News::class, $news->id, $textToEmbed);
        }

        return $news;
    }

    public function deleteNews(int $id): bool
    {
        return $this->newsRepository->delete($id);
    }
}
