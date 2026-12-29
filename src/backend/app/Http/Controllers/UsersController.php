<?php

namespace App\Http\Controllers;

use App\Http\Requests\User\CreateRequest;
use App\Http\Resources\UserResource;
use App\Services\Users\RegisterUserService;
use Illuminate\Http\JsonResponse;

class UsersController extends Controller
{
    public function __construct(public readonly RegisterUserService $service) {}

    public function store(CreateRequest $request): JsonResponse
    {
        $form = $request->validated();
        $user = $this->service->register($form);

        return response()->json([
            'message' => 'User created successfully',
            'data' => new UserResource($user),
        ], 201);
    }
}
