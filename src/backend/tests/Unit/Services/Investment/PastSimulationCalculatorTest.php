<?php

namespace Tests\Unit\Services\Investment;

use App\Services\Investment\PastSimulationCalculator;
use PHPUnit\Framework\Attributes\TestWith;
use PHPUnit\Framework\TestCase;

class PastSimulationCalculatorTest extends TestCase
{
    // シミュレーション処理の単体テスト
    public function test_can_calculate_past_simulation(): void
    {
        $calculator = new PastSimulationCalculator;

        // ダミー株価データ
        $pastPrices = [
            'metaData' => [
                'name' => 'sp500tr',
                'currency' => 'JPY',
            ],
            'body' => [
                [
                    'price' => 10000.0,
                    'record_date' => '2020-01-06',
                ],
                [
                    'price' => 20000.0,
                    'record_date' => '2020-02-03',
                ],
                [
                    'price' => 40000.0,
                    'record_date' => '2020-03-02',
                ],
            ],
        ];

        $result = $calculator->calcSimulate(
            $pastPrices,
            10000
        );

        $expected = [
            [
                'month' => '2020-01-06',
                'principal' => 10000,
                'assetValue' => 10000,
            ],
            [
                'month' => '2020-02-03',
                'principal' => 20000,
                'assetValue' => 30000,
            ],
            [
                'month' => '2020-03-02',
                'principal' => 30000,
                'assetValue' => 70000,
            ],
        ];

        $this->assertSame($expected, $result);
    }

    // 株価価格の為替換算処理を確認
    public function test_can_convert_currency(): void
    {
        $calculator = new PastSimulationCalculator;

        // ダミーの株価データ
        $pastPrices = [
            'metaData' => [
                'name' => 'sp500tr',
                'currency' => 'USD',
            ],
            'body' => [
                [
                    'price' => 100.0,
                    'record_date' => '2020-01-06',
                ],
                [
                    'price' => 200.0,
                    'record_date' => '2020-02-03',
                ],
            ],
        ];

        // ダミーの為替データ
        $exchangeRates = [
            'metaData' => [
                'baseCurrency' => 'USD',
                'quoteCurrency' => 'JPY',
            ],
            'body' => [
                '2020-01-06' => [
                    'record_date' => '2020-01-06',
                    'rate' => 100.0,
                ],
                '2020-02-03' => [
                    'record_date' => '2020-02-03',
                    'rate' => 150.0,
                ],
            ],
        ];

        $result = $calculator->convertCurrency(
            $pastPrices,
            $exchangeRates
        );

        $expected = [
            'metaData' => [
                'name' => 'sp500tr',
                'currency' => 'JPY',
            ],
            'body' => [
                [
                    'price' => 10000.0,
                    'record_date' => '2020-01-06',
                ],
                [
                    'price' => 30000.0,
                    'record_date' => '2020-02-03',
                ],
            ],
        ];

        $this->assertSame($expected, $result);
    }
}
