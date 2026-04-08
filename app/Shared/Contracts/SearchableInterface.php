<?php

namespace App\Shared\Contracts;

/**
 * Interface cho các Model có hỗ trợ tìm kiếm ngữ nghĩa (vector search).
 */
interface SearchableInterface
{
    /**
     * Tìm kiếm bằng vector similarity (cosine distance).
     *
     * @param array $embedding Vector embedding của câu query
     * @param int $limit Số kết quả tối đa
     * @return mixed
     */
    public static function searchByEmbedding(array $embedding, int $limit = 5);
}
