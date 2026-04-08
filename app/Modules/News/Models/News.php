<?php

namespace App\Modules\News\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Shared\Traits\HasEmbedding;
use App\Shared\Contracts\SearchableInterface;
use Pgvector\Laravel\HasNeighbors;
use Pgvector\Laravel\Vector;

class News extends Model implements SearchableInterface
{
    use SoftDeletes, HasEmbedding, HasNeighbors;

    protected $table = 'news';

    protected $fillable = [
        'title', 'slug', 'excerpt', 'content', 'thumbnail',
        'published_at', 'author_id', 'status', 'embedding',
    ];

    protected $casts = [
        'published_at' => 'date',
        'embedding' => Vector::class,
    ];

    public function author(): BelongsTo
    {
        return $this->belongsTo(\App\Modules\User\Models\User::class, 'author_id');
    }
}
