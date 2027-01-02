<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Tests\DatabaseTestCase;

class GuestUserAuthenticationTest extends DatabaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        config(['sanctum.stateful' => ['localhost']]);
        $this->withHeader('Origin', 'http://localhost');
    }

    // ゲストログインが行えることを確認
    public function test_guest_login_creates_an_authenticated_guest_with_initial_progress(): void
    {
        $response = $this->postJson('/api/guest-login')
            ->assertOk()
            ->assertJsonPath('data.role', 'guest');

        // ゲストユーザが作成されることを確認
        $guest = User::findOrFail($response->json('data.id'));
        $this->assertTrue($guest->isGuest());

        // ゲストユーザとしてログインできていることを確認
        $this->assertAuthenticatedAs($guest, 'web');
        $this->getJson('/api/me')
            ->assertOk()
            ->assertJsonPath('data.id', $guest->id);
    }

    // ゲストユーザのログアウト処理を確認
    public function test_logout_deletes_the_guest_and_revokes_account_access(): void
    {
        // ゲストログインの実施＆ゲストユーザ情報を取得する処理
        $response = $this->postJson('/api/guest-login')->assertOk();
        $guest = User::findOrFail($response->json('data.id'));

        $this->postJson('/api/logout')->assertOk();

        // ログアウト状態であることを確認
        $this->assertGuest('web');
        $this->app['auth']->forgetGuards();
        $this->getJson('/api/me')->assertUnauthorized();

        // ゲストユーザが削除されていることを確認
        $this->assertModelMissing($guest);
    }
}
