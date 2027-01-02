<?php

namespace App\Services\Users;

use App\Models\Curriculum;
use App\Models\User;
use App\Models\UserLearningProgress;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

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
        return $this->createUser($form, 'user');
    }

    public function registerGuest(): User
    {
        $form = [
            'name' => 'ゲストユーザ',
            'email' => 'guest-'.Str::uuid().'@mail',
            'password' => Str::random(8),
        ];

        return $this->createUser($form, 'guest');
    }

    /**
     * @param  RegisterForm  $form
     */
    private function createUser(array $form, string $role): User
    {
        return DB::transaction(function () use ($form, $role) {
            $user = User::create([
                'name' => $form['name'],
                'email' => $form['email'],
                'password' => $form['password'],
                'role' => $role,
            ]);

            $this->setInitLearningProgress($user->id);

            return $user;
        });
    }

    private function setInitLearningProgress(int $userId): void
    {
        $curriculums = Curriculum::all();
        $progresses = [];
        $now = now();

        foreach ($curriculums as $curriculum) {
            $progresses[] = [
                'user_id' => $userId,
                'curriculum_id' => $curriculum->id,
                'status' => 'not_started',
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }

        UserLearningProgress::insert($progresses);
    }
}
