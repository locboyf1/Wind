<?php

namespace App\Modules\CRM\Repositories;

use App\Shared\Repositories\BaseRepository;
use App\Modules\CRM\Models\Customer;

class CustomerRepository extends BaseRepository
{
    public function __construct(Customer $model)
    {
        parent::__construct($model);
    }

    public function getByUser(int $userId, int $perPage = 15)
    {
        return $this->model->where('user_id', $userId)->orderBy('created_at', 'desc')->paginate($perPage);
    }

    public function searchByUser(int $userId, string $keyword, int $perPage = 15)
    {
        return $this->model
            ->where('user_id', $userId)
            ->where(function ($q) use ($keyword) {
                $q->where('name', 'ILIKE', "%{$keyword}%")
                  ->orWhere('code', 'ILIKE', "%{$keyword}%")
                  ->orWhere('phone', 'ILIKE', "%{$keyword}%");
            })
            ->paginate($perPage);
    }

    public function generateCode(int $userId): string
    {
        $count = $this->model->where('user_id', $userId)->count();
        return 'KH' . str_pad($count + 1, 6, '0', STR_PAD_LEFT);
    }
}
