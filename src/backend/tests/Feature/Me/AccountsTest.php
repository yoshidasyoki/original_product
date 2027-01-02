<?php

namespace Tests\Feature\Me;

use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Tests\DatabaseTestCase;

class AccountsTest extends DatabaseTestCase
{
    // 一般ユーザはログインユーザの情報が取得できることを確認
    public function test_can_read_own_account(): void
    {
        $this->loginAsUser();

        $this->getJson('/api/me')
            ->assertOk()
            ->assertJsonPath('data.id', Auth::id())
            ->assertJsonPath('data.email', Auth::user()->email)
            ->assertJsonPath('data.role', 'user');
    }

    // 一般ユーザはアカウント情報を更新できることを確認
    public function test_can_update_profile(): void
    {
        $this->loginAsUser();
        $profile = [
            'name' => 'New Name',
            'email' => 'new@example.com',
        ];
        $response = $this->patchJson(
            '/api/me',
            [...$profile, 'password' => 'password']
        );

        $response->assertOk();
        $this->assertDatabaseHas('users', ['id' => Auth::id(), ...$profile]);
    }

    // 一般ユーザはパスワードを更新できることを確認
    public function test_can_change_password(): void
    {
        $this->loginAsUser();
        $user = Auth::user();
        $passwordRequest = [
            'currentPassword' => 'password',
            'password' => 'newPassword1',
            'passwordConfirmation' => 'newPassword1',
        ];

        $this->putJson('/api/me/password', $passwordRequest)
            ->assertOk();

        $updatedUser = User::findOrFail($user->id);
        $this->assertTrue(Hash::check('newPassword1', $updatedUser->password));
    }

    // 誤ったパスワードを入力時には更新できないことを確認
    public function test_wrong_current_password_leaves_password_unchanged(): void
    {
        $this->loginAsUser();
        $user = Auth::user();
        $original = $user->password;
        $response = $this->putJson('/api/me/password', [
            'currentPassword' => 'incorrect',
            'password' => 'newPassword1',
            'passwordConfirmation' => 'newPassword1',
        ]);

        $response
            ->assertUnprocessable()
            ->assertJsonValidationErrors('currentPassword');

        $registeredUser = User::findOrFail($user->id);
        $this->assertSame($original, $registeredUser->password);
    }

    // 一般ユーザはアカウントを削除できることを確認
    public function test_can_delete_account(): void
    {
        $this->loginAsUser();
        $user = Auth::user();
        config(['sanctum.stateful' => ['localhost']]);

        $response = $this->withHeader('Origin', 'http://localhost')
            ->deleteJson('/api/me', ['password' => 'password']);

        $response->assertOk();
        $this->assertModelMissing($user);
    }

    // ゲストユーザでもアカウント情報を取得できることを確認
    public function test_guest_can_read_own_account(): void
    {
        $user = $this->loginAsUser('guest');

        $this->getJson('/api/me')
            ->assertOk()
            ->assertJsonPath('data.id', $user->id)
            ->assertJsonPath('data.role', 'guest');
    }

    // ゲストユーザはアカウント情報を更新できないことを確認
    public function test_guest_cannot_update_profile(): void
    {
        $user = $this->loginAsUser('guest');

        $response = $this->patchJson('/api/me', [
            'name' => 'New Name',
            'email' => 'new@example.com',
            'password' => 'password',
        ]);

        $response->assertForbidden();
        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
        ]);
    }

    // ゲストユーザはパスワードを変更できないことを確認
    public function test_guest_cannot_change_password(): void
    {
        $user = $this->loginAsUser('guest');
        $original = $user->password;

        $response = $this->putJson('/api/me/password', [
            'currentPassword' => 'password',
            'password' => 'newPassword1',
            'passwordConfirmation' => 'newPassword1',
        ]);

        $response->assertForbidden();
        $registeredUser = User::findOrFail($user->id);
        $this->assertSame($original, $registeredUser->password);
    }

    // ゲストユーザは退会できないことを確認
    public function test_guest_cannot_delete_account(): void
    {
        $user = $this->loginAsUser('guest');
        config(['sanctum.stateful' => ['localhost']]);

        $response = $this->withHeader('Origin', 'http://localhost')
            ->deleteJson('/api/me', ['password' => 'password']);

        $response->assertForbidden();
        $this->assertModelExists($user);
    }
}
