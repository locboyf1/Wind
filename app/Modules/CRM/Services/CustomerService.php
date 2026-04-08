<?php

namespace App\Modules\CRM\Services;

use App\Modules\CRM\Repositories\CustomerRepository;
use App\Modules\CRM\Models\Customer;

class CustomerService
{
    protected CustomerRepository $customerRepository;

    public function __construct(CustomerRepository $customerRepository)
    {
        $this->customerRepository = $customerRepository;
    }

    public function getCustomers(int $userId, ?string $keyword = null, int $perPage = 15)
    {
        if ($keyword) {
            return $this->customerRepository->searchByUser($userId, $keyword, $perPage);
        }
        return $this->customerRepository->getByUser($userId, $perPage);
    }

    public function createCustomer(int $userId, array $data): Customer
    {
        $data['user_id'] = $userId;
        $data['code'] = $data['code'] ?? $this->customerRepository->generateCode($userId);
        return $this->customerRepository->create($data);
    }

    public function updateCustomer(int $id, array $data): ?Customer
    {
        return $this->customerRepository->update($id, $data);
    }

    public function deleteCustomer(int $id): bool
    {
        return $this->customerRepository->delete($id);
    }
}
