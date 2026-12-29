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

class AccountsController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        return response()->json([
            'data' => new UserResource($request->user()),
        ]);
    }

    public function update(UpdateInfoRequest $request): JsonResponse
    {
        $form = $request->validated();
        $user = $request->user();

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

        $user->fill([
            'password' => $form['password'],
        ])->save();

        return response()->json([
            'message' => 'Password updated successfully.',
        ], 200);
    }

    public function destroy(DestroyRequest $request): JsonResponse
    {
        $request->validated();

        $request->user()->delete();

        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'User account deleted successfully.',
        ], 200);
    }
}
