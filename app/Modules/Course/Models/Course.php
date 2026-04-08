<?php

namespace App\Modules\Course\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Shared\Traits\HasEmbedding;
use App\Shared\Contracts\SearchableInterface;
use Pgvector\Laravel\HasNeighbors;
use Pgvector\Laravel\Vector;

class Course extends Model implements SearchableInterface
{
    use SoftDeletes, HasEmbedding, HasNeighbors;

    protected $fillable = [
        'title',
        'slug',
        'description',
        'content',
        'thumbnail',
        'price',
        'instructor_id',
        'instructor_name',
        'views_count',
        'rating',
        'status',
        'embedding',
    ];

    protected $casts = [
        'price' => 'decimal:0',
        'rating' => 'float',
        'embedding' => Vector::class,
    ];

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(\App\Modules\User\Models\User::class, 'instructor_id');
    }
}
