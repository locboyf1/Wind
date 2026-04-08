<?php

namespace App\Modules\Group\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Group extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name', 'description', 'thumbnail', 'creator_id',
        'members_count', 'status',
    ];

    public function creator(): BelongsTo
    {
        return $this->belongsTo(\App\Modules\User\Models\User::class, 'creator_id');
    }

    public function members(): BelongsToMany
    {
        return $this->belongsToMany(
            \App\Modules\User\Models\User::class,
            'group_members',
            'group_id',
            'user_id'
        )->withPivot('role')->withTimestamps();
    }
}
