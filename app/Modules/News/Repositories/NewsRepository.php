<?php

namespace App\Modules\News\Repositories;

use App\Shared\Repositories\BaseRepository;
use App\Modules\News\Models\News;

class NewsRepository extends BaseRepository
{
    public function __construct(News $model)
    {
        parent::__construct($model);
    }

    public function getPublished(int $perPage = 12)
    {
        return $this->model
            ->where('status', 'published')
            ->orderBy('published_at', 'desc')
            ->paginate($perPage);
    }

    public function findBySlug(string $slug): ?News
    {
        return $this->model->where('slug', $slug)->first();
    }

    public function getLatest(int $limit = 3)
    {
        return $this->model
            ->where('status', 'published')
            ->orderBy('published_at', 'desc')
            ->limit($limit)
            ->get();
    }
}
