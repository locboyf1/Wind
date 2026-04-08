<?php

namespace App\Modules\CRM\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Customer extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'code', 'name', 'phone', 'email', 'address',
        'current_debt', 'total_sales', 'user_id',
    ];

    protected $casts = [
        'current_debt' => 'decimal:0',
        'total_sales' => 'decimal:0',
    ];

    public function owner(): BelongsTo
    {
        return $this->belongsTo(\App\Modules\User\Models\User::class, 'user_id');
    }
}
