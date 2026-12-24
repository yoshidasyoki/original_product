<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Tests\DatabaseTestCase;

class AuthenticationTest extends DatabaseTestCase
{
    private const REGISTRATION = [
        'name' => 'Taro',
        'email' => 'taro@example.com',
        'password' => 'testPassword1',
        'passwordConfirmation' => 'testPassword1',
    ];

    protected function setUp(): void
    {
        parent::setUp();
        config(['sanctum.stateful' => ['localhost']]);
        $this->withHeader('Origin', 'http://localhost');
    }

    // ユーザ登録が行えることを確認
    public function test_registration_stores_the_user_with_a_hashed_password(): void
    {
        $response = $this->postJson('/api/users', self::REGISTRATION);
        $response->assertCreated();

        $user = User::where('email', self::REGISTRATION['email'])->first();
        $this->assertSame('Taro', $user->name);
        $this->assertTrue(Hash::check(self::REGISTRATION['password'], $user->password));
    }

    // 必須項目が抜けていた場合に登録処理がされないことを確認
    public function test_registration_requires_all_fields(): void
    {
        $response = $this->postJson('/api/users', []);
        $response->assertUnprocessable();

        $response->assertJsonValidationErrors([
            'name',
            'email',
            'password',
            'passwordConfirmation',
        ]);
        $this->assertDatabaseCount('users', 0);
    }

    // メールアドレスの重複があった場合は登録できないことを確認
    public function test_registration_rejects_duplicate_email(): void
    {
        $user = $this->createUser();

        $response = $this->postJson('/api/users', [...self::REGISTRATION, 'email' => $user->email]);
        $response->assertUnprocessable();
        $response->assertJsonValidationErrors('email');
        $this->assertDatabaseCount('users', 1);
    }

    // ログインが正常に行えることを確認
    public function test_valid_credentials_start_a_session(): void
    {
        $user = $this->createUser();

        $response = $this->postJson('/api/login', [
            'email' => $user->email,
            'password' => 'password',
        ]);
        $response->assertOk();
        $response->assertJsonPath('data.id', $user->id);
        $this->assertAuthenticatedAs($user, 'web');
    }

    // 誤ったパスワードではログインできないことを確認
    public function test_wrong_password_is_rejected(): void
    {
        $user = $this->createUser();

        $response = $this->postJson('/api/login', [
            'email' => $user->email,
            'password' => 'incorrect',
        ]);
        $response->assertUnauthorized();
        $this->assertGuest('web');
    }

    // 登録されていないメールアドレスではログインできないことを確認
    public function test_unknown_email_is_rejected(): void
    {
        $response = $this->postJson('/api/login', [
            'email' => 'unknown@example.com',
            'password' => 'incorrect',
        ]);
        $response->assertUnauthorized();
        $this->assertGuest('web');
    }

    // ログアウト処理の動作確認
    public function test_logout_revokes_access_to_the_account(): void
    {
        $user = $this->createUser();
        $this->actingAs($user, 'web');

        $response = $this->postJson('/api/logout');
        $response->assertOk();
        $this->assertGuest('web');
    }
}
