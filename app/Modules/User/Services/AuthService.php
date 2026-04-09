<?php

namespace App\Modules\User\Services;

use App\Modules\User\Repositories\UserRepository;
use App\Modules\User\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthService
{
    protected UserRepository $userRepository;

    public function __construct(UserRepository $userRepository)
    {
        $this->userRepository = $userRepository;
    }

    /**
     * Đăng ký user mới.
     *
     * @param array $data ['name', 'email', 'password', ...]
     * @return array ['user' => User, 'token' => string]
     */
    public function register(array $data): array
    {
        $data['password'] = $data['password']; // sẽ tự hash nhờ cast 'hashed'
        $data['role'] = 'user'; // Mặc định role = user

        $user = $this->userRepository->create($data);

        $token = $user->createToken('auth-token')->plainTextToken;

        return [
            'user' => $user,
            'token' => $token,
        ];
    }

    /**
     * Đăng nhập.
     *
     * @param string $email
     * @param string $password
     * @return array ['user' => User, 'token' => string]
     * @throws ValidationException
     */
    public function login(string $email, string $password): array
    {
        $user = $this->userRepository->findByEmail($email);

        if (!$user || !Hash::check($password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email hoặc mật khẩu không chính xác.'],
            ]);
        }

        if ($user->is_locked) {
            throw ValidationException::withMessages([
                'email' => ['Tài khoản của bạn đã bị khóa. Vui lòng liên hệ quản trị viên.'],
            ]);
        }

        // Xóa token cũ (nếu có) để tạo mới
        $user->tokens()->delete();
        $token = $user->createToken('auth-token')->plainTextToken;

        return [
            'user' => $user,
            'token' => $token,
        ];
    }

    /**
     * Đăng xuất - xóa token hiện tại.
     */
    public function logout(User $user): void
    {
        $user->currentAccessToken()->delete();
    }
}
