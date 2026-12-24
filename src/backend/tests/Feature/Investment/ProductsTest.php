<?php

namespace Tests\Feature\Investment;

use App\Models\InvestmentProduct;
use App\Models\MarketPrice;
use Tests\DatabaseTestCase;

class ProductsTest extends DatabaseTestCase
{
    // 投資ファンドデータを取得できることを確認
    public function test_guest_can_list_products_with_price_history(): void
    {
        $product = InvestmentProduct::create([
            'name' => 'sp500tr',
            'currency' => 'USD',
        ]);
        MarketPrice::insert([
            'investment_product_id' => $product->id,
            'record_date' => '2020-01-06',
            'price' => 100,
        ]);

        $response = $this->getJson('/api/investment/products');

        $response->assertOk();
        $response->assertJsonCount(1, 'data');
        $response->assertJsonPath('data.0.id', $product->id);
        $response->assertJsonPath('data.0.name', 'sp500tr');
    }
}
