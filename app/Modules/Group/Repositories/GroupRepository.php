<?php

namespace App\Modules\Group\Repositories;

use App\Shared\Repositories\BaseRepository;
use App\Modules\Group\Models\Group;

class GroupRepository extends BaseRepository
{
    public function __construct(Group $model)
    {
        parent::__construct($model);
    }

    public function getActive(int $perPage = 12)
    {
        return $this->model
            ->where('status', 'active')
            ->orderBy('members_count', 'desc')
            ->paginate($perPage);
    }

    public function getUserGroups(int $userId)
    {
        return $this->model
            ->whereHas('members', fn($q) => $q->where('user_id', $userId))
            ->get();
    }
}
