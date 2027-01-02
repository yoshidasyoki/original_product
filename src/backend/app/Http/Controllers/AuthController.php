<?php

namespace App\Http\Controllers;

use App\Http\Requests\AuthRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Services\Users\RegisterUserService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function __construct(private readonly RegisterUserService $registerUserService) {}

    public function login(AuthRequest $request): JsonResponse
    {
        if (! Auth::guard('web')->attempt($request->validated())) {
            return response()->json([
                'message' => 'Invalid credentials.',
                'errors' => [
                    'auth' => ['ユーザーIDまたはパスワードが正しくありません。'],
                ],
            ], 401);
        }

        $request->session()->regenerate();
        $user = Auth::guard('web')->user();

        return response()->json([
            'message' => 'Login successful.',
            'data' => new UserResource($user),
        ]);
    }

    public function guestLogin(Request $request): JsonResponse
    {
        $user = $this->registerUserService->registerGuest();

        Auth::guard('web')->login($user);
        $request->session()->regenerate();

        return response()->json([
            'message' => 'Guest user login successful.',
            'data' => new UserResource($user),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $user = Auth::guard('web')->user();

        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        // ゲストユーザーの場合はアカウントを削除
        if ($user instanceof User && $user->isGuest()) {
            $user->delete();
        }

        return response()->json([
            'message' => 'Logged out successfully.',
        ]);
    }
}
