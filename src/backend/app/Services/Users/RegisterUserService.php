<?php

namespace App\Services\Users;

use App\Models\Curriculum;
use App\Models\User;
use App\Models\UserLearningProgress;
use Illuminate\Support\Facades\DB;

/**
 * @phpstan-type RegisterForm array{
 *     name: string,
 *     email: string,
 *     password: string
 * }
 */
class RegisterUserService
{
    /**
     * @param  RegisterForm  $form
     */
    public function register(array $form): User
    {
        $user = DB::transaction(function () use ($form) {
            $user = $this->createUser($form);
            $this->setInitLearningProgress($user->id);

            return $user;
        });

        return $user;
    }

    /**
     * @param  RegisterForm  $form
     */
    private function createUser(array $form): User
    {
        return User::create([
            'name' => $form['name'],
            'email' => $form['email'],
            'password' => $form['password'],
        ]);
    }

    private function setInitLearningProgress(int $userId): void
    {
        $curriculums = Curriculum::all();
        $progresses = [];
        $now = now();

        // 学習進捗の登録データを作成
        foreach ($curriculums as $curriculum) {
            $progresses[] = [
                'user_id' => $userId,
                'curriculum_id' => $curriculum->id,
                'status' => 'not_started',
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }

        // 学習進捗を一括登録
        UserLearningProgress::insert($progresses);
    }
}
