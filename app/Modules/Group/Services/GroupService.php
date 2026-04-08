<?php

namespace App\Modules\Group\Services;

use App\Modules\Group\Repositories\GroupRepository;
use App\Modules\Group\Models\Group;

class GroupService
{
    protected GroupRepository $groupRepository;

    public function __construct(GroupRepository $groupRepository)
    {
        $this->groupRepository = $groupRepository;
    }

    public function getActiveGroups(int $perPage = 12)
    {
        return $this->groupRepository->getActive($perPage);
    }

    public function getAllGroups(int $perPage = 15)
    {
        return $this->groupRepository->paginate($perPage);
    }

    public function getUserGroups(int $userId)
    {
        return $this->groupRepository->getUserGroups($userId);
    }

    public function createGroup(array $data): Group
    {
        return $this->groupRepository->create($data);
    }

    public function updateGroup(int $id, array $data): ?Group
    {
        return $this->groupRepository->update($id, $data);
    }

    public function deleteGroup(int $id): bool
    {
        return $this->groupRepository->delete($id);
    }

    public function joinGroup(int $groupId, int $userId): bool
    {
        $group = $this->groupRepository->find($groupId);
        if (!$group) return false;

        if ($group->members()->where('user_id', $userId)->exists()) {
            return false; // Đã là thành viên
        }

        $group->members()->attach($userId, ['role' => 'member']);
        $group->increment('members_count');
        return true;
    }

    public function leaveGroup(int $groupId, int $userId): bool
    {
        $group = $this->groupRepository->find($groupId);
        if (!$group) return false;

        $group->members()->detach($userId);
        $group->decrement('members_count');
        return true;
    }
}
