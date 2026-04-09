<?php

namespace App\Modules\CRM\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\CRM\Services\CustomerService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    protected CustomerService $customerService;

    public function __construct(CustomerService $customerService)
    {
        $this->customerService = $customerService;
    }

    public function index(Request $request): JsonResponse
    {
        $keyword = $request->input('q');
        $customers = $this->customerService->getCustomers(
            $request->user()->id,
            $keyword,
            $request->input('per_page', 15)
        );
        return response()->json($customers);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',
            'current_debt' => 'nullable|numeric|min:0',
            'total_sales' => 'nullable|numeric|min:0',
        ]);

        $validated['current_debt'] = $validated['current_debt'] ?? 0;
        $validated['total_sales'] = $validated['total_sales'] ?? 0;

        $customer = $this->customerService->createCustomer($request->user()->id, $validated);

        return response()->json([
            'message' => 'Thêm khách hàng thành công!',
            'customer' => $customer,
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',
            'current_debt' => 'nullable|numeric|min:0',
            'total_sales' => 'nullable|numeric|min:0',
        ]);

        $validated['current_debt'] = $validated['current_debt'] ?? 0;
        $validated['total_sales'] = $validated['total_sales'] ?? 0;

        $customer = $this->customerService->updateCustomer($id, $validated);
        if (!$customer) return response()->json(['message' => 'Không tìm thấy.'], 404);
        return response()->json(['message' => 'Cập nhật thành công!', 'customer' => $customer]);
    }

    public function destroy(int $id): JsonResponse
    {
        if (!$this->customerService->deleteCustomer($id)) {
            return response()->json(['message' => 'Không tìm thấy.'], 404);
        }
        return response()->json(['message' => 'Đã xóa khách hàng.']);
    }
}
