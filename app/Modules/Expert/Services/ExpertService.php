<?php

namespace App\Modules\Expert\Services;

use App\Modules\Expert\Repositories\ExpertRepository;
use App\Modules\Expert\Models\Expert;

class ExpertService
{
    protected ExpertRepository $expertRepository;

    public function __construct(ExpertRepository $expertRepository)
    {
        $this->expertRepository = $expertRepository;
    }

    public function getActiveExperts(int $perPage = 12) { return $this->expertRepository->getActive($perPage); }
    public function getAllExperts(int $perPage = 15) { return $this->expertRepository->paginate($perPage); }
    public function getExpertsByField(string $field, int $perPage = 12) { return $this->expertRepository->getByField($field, $perPage); }
    public function createExpert(array $data): Expert { return $this->expertRepository->create($data); }
    public function updateExpert(int $id, array $data): ?Expert { return $this->expertRepository->update($id, $data); }
    public function deleteExpert(int $id): bool { return $this->expertRepository->delete($id); }
}
