<?php

namespace App\Http\Controllers\Me;

use App\Http\Controllers\Controller;
use App\Http\Requests\User\DestroyRequest;
use App\Http\Requests\User\UpdateInfoRequest;
use App\Http\Requests\User\UpdatePasswordRequest;
use App\Http\Resources\UserResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AccountsController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'data' => new UserResource($user),
        ]);
    }

    public function update(UpdateInfoRequest $request): JsonResponse
    {
        $form = $request->validated();
        $user = $request->user();

        // 入力パスワードが異なる場合はエラーを返す
        if (! Hash::check($form['password'], $user->password)) {
            return response()->json([
                'message' => 'The provided data is invalid.',
                'errors' => [
                    'password' => ['パスワードが一致しません。'],
                ],
            ], 422);
        }

        $user->fill([
            'name' => $form['name'],
            'email' => $form['email'],
        ])->save();

        return response()->json([
            'message' => 'User personal info updated successfully.',
            'data' => new UserResource($user),
        ], 200);
    }

    public function updatePassword(UpdatePasswordRequest $request): JsonResponse
    {
        $form = $request->validated();
        $user = $request->user();

        if (! Hash::check($form['currentPassword'], $user->password)) {
            return response()->json([
                'message' => 'The provided data is invalid.',
                'errors' => [
                    'current_password' => ['現在のパスワードが一致しません。'],
                ],
            ], 422);
        }

        $user->fill([
            'password' => Hash::make($form['password']),
        ])->save();

        return response()->json([
            'message' => 'Password updated successfully.',
        ], 200);
    }

    public function destroy(DestroyRequest $request): JsonResponse
    {
        $form = $request->validated();
        $user = $request->user();

        if (! Hash::check($form['password'], $user->password)) {
            return response()->json([
                'message' => 'The provided data is invalid.',
                'errors' => [
                    'password' => ['パスワードが一致しません。'],
                ],
            ], 422);
        }

        $user->delete();

        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'User account deleted successfully.',
        ], 200);
    }
}
