<?php

namespace App\Modules\User\Repositories;

use App\Shared\Repositories\BaseRepository;
use App\Modules\User\Models\User;

class UserRepository extends BaseRepository
{
    public function __construct(User $model)
    {
        parent::__construct($model);
    }

    /**
     * Tìm user theo email.
     */
    public function findByEmail(string $email): ?User
    {
        return $this->model->where('email', $email)->first();
    }
}
