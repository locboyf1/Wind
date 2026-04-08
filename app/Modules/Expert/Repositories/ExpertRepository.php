<?php

namespace App\Modules\Expert\Repositories;

use App\Shared\Repositories\BaseRepository;
use App\Modules\Expert\Models\Expert;

class ExpertRepository extends BaseRepository
{
    public function __construct(Expert $model)
    {
        parent::__construct($model);
    }

    public function getActive(int $perPage = 12)
    {
        return $this->model->where('status', 'active')->orderBy('rating', 'desc')->paginate($perPage);
    }

    public function getByField(string $field, int $perPage = 12)
    {
        return $this->model->where('status', 'active')->where('field', 'ILIKE', "%{$field}%")->paginate($perPage);
    }
}
