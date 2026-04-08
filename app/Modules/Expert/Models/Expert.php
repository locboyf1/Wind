<?php

namespace App\Modules\Expert\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Expert extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'user_id', 'name', 'field', 'bio', 'avatar',
        'rating', 'consultations_count', 'status',
    ];

    protected $casts = [
        'rating' => 'float',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(\App\Modules\User\Models\User::class);
    }
}
