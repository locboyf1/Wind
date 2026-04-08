<?php

namespace App\Shared\Traits;

use Illuminate\Support\Facades\DB;
use Pgvector\Laravel\Vector;

/**
 * Trait cho Eloquent Model hỗ trợ vector embedding.
 * Sử dụng: use HasEmbedding; trong Model.
 */
trait HasEmbedding
{
    /**
     * Tìm kiếm bằng cosine similarity.
     *
     * @param array $embedding Vector embedding của câu query
     * @param int $limit Số kết quả tối đa
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public static function searchByEmbedding(array $embedding, int $limit = 5)
    {
        $vector = new Vector($embedding);
        $table = (new static)->getTable();

        return static::query()
            ->whereNotNull('embedding')
            ->where('status', 'published')
            ->orderByRaw('embedding <=> ?', [$vector])
            ->limit($limit)
            ->get();
    }
}
