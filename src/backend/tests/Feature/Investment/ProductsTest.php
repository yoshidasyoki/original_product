<?php

namespace Tests\Feature\Investment;

use App\Models\InvestmentProduct;
use App\Models\MarketPrice;
use Tests\DatabaseTestCase;

class ProductsTest extends DatabaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        $sp500 = InvestmentProduct::create([
            'name' => 'sp500tr',
            'currency' => 'USD',
        ]);

        $nasdaq = InvestmentProduct::create([
            'name' => 'nasdaq100',
            'currency' => 'USD',
        ]);

        MarketPrice::insert([
            [
                'investment_product_id' => $sp500->id,
                'record_date' => '2000-01-01',
                'price' => 1000,
            ],
            [
                'investment_product_id' => $sp500->id,
                'record_date' => '2026-10-31',
                'price' => 5000,
            ],
            [
                'investment_product_id' => $nasdaq->id,
                'record_date' => '2010-01-01',
                'price' => 2000,
            ],
        ]);
    }

    // 全投資ファンドを取得できることを確認
    public function test_can_get_all_products(): void
    {
        $response = $this->getJson('/api/investment/products');

        $response->assertOk();
        $response->assertJsonCount(2, 'data');
        $response->assertJsonFragment(['name' => 'sp500tr']);
        $response->assertJsonFragment(['name' => 'nasdaq100']);
    }

    // ファンド名で絞り込みできることを確認
    public function test_can_filter_products_by_name(): void
    {
        $response = $this->getJson('/api/investment/products?name=sp500tr');

        $response->assertOk();
        $response->assertJsonCount(1, 'data');
        $response->assertJsonPath('data.0.name', 'sp500tr');
        $response->assertJsonPath('data.0.currency', 'USD');
    }

    // 存在しないファンド名の場合は空配列を返すことを確認
    public function test_returns_empty_array_for_unknown_name(): void
    {
        $response = $this->getJson('/api/investment/products?name=unknown');

        $response->assertOk();
        $response->assertJsonPath('data', []);
    }
}
