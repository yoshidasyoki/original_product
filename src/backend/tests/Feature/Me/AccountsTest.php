<?php

namespace Tests\Feature\Me;

use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Tests\DatabaseTestCase;

class AccountsTest extends DatabaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        $this->actingAs($this->createUser(), 'web');
    }

    // ログインユーザの情報が取得できることを確認
    public function test_can_read_own_account(): void
    {
        $response = $this->getJson('/api/me');

        $response->assertOk();
        $response->assertJsonPath('data.id', Auth::id());
        $response->assertJsonPath('data.email', Auth::user()->email);
    }

    // アカウント情報を更新できることを確認
    public function test_can_update_profile(): void
    {
        $profile = [
            'name' => 'New Name',
            'email' => 'new@example.com',
        ];
        $response = $this->patchJson('/api/me', [...$profile, 'password' => 'password']);

        $response->assertOk();
        $this->assertDatabaseHas('users', ['id' => Auth::id(), ...$profile]);
    }

    // パスワードを更新できることを確認
    public function test_can_change_password(): void
    {
        $user = Auth::user();
        $passwordRequest = [
            'currentPassword' => 'password',
            'password' => 'newPassword1',
            'passwordConfirmation' => 'newPassword1',
        ];
        $response = $this->putJson('/api/me/password', $passwordRequest);

        $response->assertOk();
        $updatedUser = User::findOrFail($user->id);
        $this->assertTrue(Hash::check('newPassword1', $updatedUser->password));
    }

    // 誤ったパスワードを入力時には更新できないことを確認
    public function test_wrong_current_password_leaves_password_unchanged(): void
    {
        $user = Auth::user();
        $original = $user->password;
        $response = $this->putJson('/api/me/password', [
            'currentPassword' => 'incorrect',
            'password' => 'newPassword1',
            'passwordConfirmation' => 'newPassword1',
        ]);

        $response->assertUnprocessable();
        $response->assertJsonValidationErrors('currentPassword');
        $registeredUser = User::findOrFail($user->id);
        $this->assertSame($original, $registeredUser->password);
    }

    // アカウントを削除できることを確認
    public function test_can_delete_account(): void
    {
        $user = Auth::user();
        config(['sanctum.stateful' => ['localhost']]);

        $response = $this->withHeader('Origin', 'http://localhost')
            ->deleteJson('/api/me', ['password' => 'password']);

        $response->assertOk();
        $this->assertModelMissing($user);
    }
}
