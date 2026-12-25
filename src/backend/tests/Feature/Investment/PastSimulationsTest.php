<?php

namespace Tests\Feature\Investment;

use App\Models\ExchangeRate;
use App\Models\InvestmentProduct;
use App\Models\MarketPrice;
use PHPUnit\Framework\Attributes\TestWith;
use Tests\DatabaseTestCase;

class PastSimulationsTest extends DatabaseTestCase
{
    // 毎月の積立値を設定
    private const FORM = [
        'startMonth' => '2020-01',
        'endMonth' => '2020-02',
        'monthlyAmount' => 10000,
        'currency' => 'JPY',
    ];

    private string $url;

    private InvestmentProduct $product;

    protected function setUp(): void
    {
        parent::setUp();
        // 投資ファンドデータを作成
        $this->product = InvestmentProduct::create([
            'name' => 'sp500tr',
            'currency' => 'USD',
        ]);

        $this->url = "/api/investment/products/{$this->product->id}/past-simulations";
    }

    // ダミーの株価データを登録
    private function insertPrices(): void
    {
        $product = $this->product;
        MarketPrice::insert([
            [
                'investment_product_id' => $product->id,
                'record_date' => '2020-01-06',
                'price' => 100,
            ],
            [
                'investment_product_id' => $product->id,
                'record_date' => '2020-02-03',
                'price' => 200,
            ],
        ]);
    }

    // シミュレーションが正常に行えることを確認
    public function test_can_simulate_past_investment(): void
    {
        $this->insertPrices();
        ExchangeRate::insert([
            [
                'record_date' => '2020-01-06',
                'base_currency' => 'USD',
                'quote_currency' => 'JPY',
                'rate' => 100,
            ],
            [
                'record_date' => '2020-02-03',
                'base_currency' => 'USD',
                'quote_currency' => 'JPY',
                'rate' => 150,
            ],
        ]);

        $response = $this->postJson($this->url, self::FORM);

        $response->assertOk();
        $response->assertJsonPath('data.conditions.name', 'sp500tr');
        $response->assertJsonPath('data.conditions.contributionMonths', 2);
        $response->assertJsonPath('data.summary.principal', 20000);
        $response->assertJsonPath('data.summary.assetValue', 40000);
        $response->assertJsonPath('data.summary.profit', 20000);
        $response->assertJsonPath('data.summary.currency', 'JPY');
        $response->assertJsonCount(2, 'data.chart');
    }

    // 為替換算がない場合でも正常にシミュレーションできることを確認
    public function test_same_currency_needs_no_exchange_rates(): void
    {
        $this->insertPrices();
        $response = $this->postJson($this->url, [...self::FORM, 'currency' => 'USD']);

        $response->assertOk();
        $response->assertJsonPath('data.summary.assetValue', 30000);
        $response->assertJsonPath('data.summary.currency', 'USD');
    }

    // 空値でPOSTしたときにバリデーションエラーとなることを確認
    public function test_all_simulation_fields_are_required(): void
    {
        $form = [];
        $response = $this->postJson($this->url, $form);

        $response->assertUnprocessable();
        $response->assertJsonValidationErrors(array_keys(self::FORM));
    }

    // 不正な値を入力時にバリデーションエラーとなることを確認
    #[TestWith(['startMonth', '2020-03'])]
    #[TestWith(['monthlyAmount', 999])]
    public function test_invalid_conditions_are_rejected(string $field, string|int $value): void
    {
        $response = $this->postJson($this->url, [...self::FORM, $field => $value]);

        $response->assertUnprocessable();
        $response->assertJsonValidationErrors($field);
    }

    // 存在しない投資ファンドにアクセスが来た時の挙動を確認
    public function test_unknown_product_returns_not_found(): void
    {
        $this->product->delete();
        $this->postJson($this->url, self::FORM)->assertNotFound();
    }
}
