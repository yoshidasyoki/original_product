<?php

namespace Tests;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use RuntimeException;

abstract class DatabaseTestCase extends TestCase
{
    use RefreshDatabase;

    protected function beforeRefreshingDatabase(): void
    {
        $database = DB::connection()->getDatabaseName();
        if ($database !== ':memory:' && ! preg_match('/(^|_)test(ing)?(_|$)/i', $database)) {
            throw new RuntimeException('RefreshDatabase requires a dedicated test database, e.g. laravel_test.');
        }
    }

    protected function createUser(): User
    {
        // The default factory includes email_verified_at and remember_token, absent from users.
        return User::create(User::factory()->make()->only(['name', 'email', 'password']));
    }
}
