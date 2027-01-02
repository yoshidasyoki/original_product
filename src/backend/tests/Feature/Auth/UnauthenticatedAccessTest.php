<?php

namespace Tests\Feature\Auth;

use PHPUnit\Framework\Attributes\TestWith;
use Tests\TestCase;

// ログイン必須ページへはログアウト状態ではアクセスできないことを確認
class UnauthenticatedAccessTest extends TestCase
{
    // アカウント管理
    #[TestWith(['GET', '/api/me'])]
    #[TestWith(['PATCH', '/api/me'])]
    #[TestWith(['PUT', '/api/me/password'])]
    #[TestWith(['DELETE', '/api/me'])]
    public function test_unauthenticated_users_cannot_access_account_routes(string $method, string $url): void
    {
        $response = $this->json($method, $url);
        $response->assertUnauthorized();
    }

    // 家計簿
    #[TestWith(['GET', '/api/household/transactions'])]
    #[TestWith(['POST', '/api/household/transactions'])]
    #[TestWith(['GET', '/api/household/transactions/1'])]
    #[TestWith(['PUT', '/api/household/transactions/1'])]
    #[TestWith(['PATCH', '/api/household/transactions/1'])]
    #[TestWith(['DELETE', '/api/household/transactions/1'])]
    #[TestWith(['GET', '/api/household/categories'])]
    #[TestWith(['GET', '/api/household/summaries'])]
    public function test_unauthenticated_users_cannot_access_household_routes(string $method, string $url): void
    {
        $response = $this->json($method, $url);
        $response->assertUnauthorized();
    }

    // 学習ガイド
    #[TestWith(['GET', '/api/me/learning-progress/curriculums'])]
    #[TestWith(['PUT', '/api/me/learning-progress/curriculums'])]
    #[TestWith(['GET', '/api/me/learning-progress/curriculums/1'])]
    #[TestWith(['PATCH', '/api/me/learning-progress/curriculums/1'])]
    public function test_unauthenticated_users_cannot_access_learning_routes(string $method, string $url): void
    {
        $response = $this->json($method, $url);
        $response->assertUnauthorized();
    }
}
