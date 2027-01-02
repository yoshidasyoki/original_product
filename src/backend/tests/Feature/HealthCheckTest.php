<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class HealthCheckTest extends TestCase
{
    // APIサーバーのルートが公開されていないことを確認
    public function test_root_returns_not_found(): void
    {
        $this->get('/')->assertNotFound();
    }

    // ヘルスチェックが正常に動作することを確認
    public function test_health_check_returns_ok(): void
    {
        $this->get('/up')->assertOk();
    }
}
