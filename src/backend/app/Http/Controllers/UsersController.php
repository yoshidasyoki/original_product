<?php

namespace App\Http\Controllers;

use App\Http\Requests\User\CreateRequest;
use App\Http\Resources\UserResource;
use App\Models\Curriculum;
use App\Models\User;
use App\Models\UserLearningProgress;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UsersController extends Controller
{
    public function store(CreateRequest $request): JsonResponse
    {
        $form = $request->validated();

        $user = DB::transaction(function () use ($form) {
            // ユーザ作成
            $user = User::create([
                'name' => $form['name'],
                'email' => $form['email'],
                'password' => Hash::make($form['password']),
            ]);

            // 学習進捗の登録データを作成
            $curriculums = Curriculum::all();
            $progresses = [];
            $now = now();

            foreach ($curriculums as $curriculum) {
                $progresses[] = [
                    'user_id' => $user->id,
                    'curriculum_id' => $curriculum->id,
                    'status' => 'not_started',
                    'created_at' => $now,
                    'updated_at' => $now,
                ];
            }

            // 学習進捗を一括登録
            UserLearningProgress::insert($progresses);

            return $user;
        });

        return response()->json([
            'message' => 'User created successfully',
            'user' => new UserResource($user),
        ], 201);
    }
}
