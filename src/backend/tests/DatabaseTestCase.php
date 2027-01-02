<?php

namespace Tests;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use RuntimeException;

abstract class DatabaseTestCase extends TestCase
{
    use RefreshDatabase;

    // 開発用・本番用DBの誤初期化を防ぐため、テスト専用DBであることを確認
    protected function beforeRefreshingDatabase(): void
    {
        $database = DB::connection()->getDatabaseName();
        if ($database !== ':memory:' && ! preg_match('/(^|_)test(ing)?(_|$)/i', $database)) {
            throw new RuntimeException('RefreshDatabase requires a dedicated test database, e.g. laravel_test.');
        }
    }

    // テスト用ユーザーを作成
    protected function createUser(string $role = 'user'): User
    {
        return User::create([
            'name' => 'テストユーザー',
            'email' => Str::uuid().'@example.com',
            'password' => Hash::make('password'),
            'role' => $role,
        ]);
    }

    // テスト用ユーザーを作成してログイン
    protected function loginAsUser(string $role = 'user'): User
    {
        $user = $this->createUser($role);
        $this->actingAs($user, 'web');

        return $user;
    }
}
