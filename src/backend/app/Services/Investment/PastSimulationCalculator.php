<?php

namespace App\Services\Investment;

/**
 * @phpstan-type MonthlyResult array{
 *     month: string,
 *     principal: int,
 *     assetValue: int
 * }
 * @phpstan-type PastPrices array{
 *     metaData: array{
 *         name: string,
 *         currency: string
 *     },
 *     body: list<array{
 *         price: float,
 *         record_date: string
 *     }>
 * }
 * @phpstan-type ExchangeRates array{
 *     metaData: array{
 *         baseCurrency: string,
 *         quoteCurrency: string
 *     },
 *     body: array<string, array{
 *         record_date: string,
 *         rate: float
 *     }>
 * }
 */
class PastSimulationCalculator
{
    // ファンド・指数の通貨単位をリクエストの通貨に換算する
    /**
     * @param  PastPrices  $pastPrices
     * @param  ExchangeRates  $exchangeRates
     * @return PastPrices
     */
    public function convertCurrency(array $pastPrices, array $exchangeRates): array
    {
        $rateRecords = $exchangeRates['body'];  // 為替レートの配列データ
        $pastPriceRecords = $pastPrices['body'];

        $convertedPrices = [
            'metaData' => [
                'name' => $pastPrices['metaData']['name'],
                'currency' => $exchangeRates['metaData']['quoteCurrency'],
            ],
            'body' => [],
        ];
        foreach ($pastPriceRecords as $pastPriceRecord) {
            $rate = $rateRecords[$pastPriceRecord['record_date']]['rate'];
            $convertedPrice = $pastPriceRecord['price'] * $rate;
            $convertedPrices['body'][] = [
                'price' => $convertedPrice,
                'record_date' => $pastPriceRecord['record_date'],
            ];
        }

        return $convertedPrices;
    }

    // シミュレーションの演算処理
    /**
     * @param  PastPrices  $pastPrices
     * @return list<MonthlyResult>
     */
    public function calcSimulate(array $pastPrices, int $monthlyAmount): array
    {
        $result = [];

        $pastPriceRecords = $pastPrices['body'];
        $principal = 0;     // 総積立額を格納する変数
        $totalUnits = 0;    // 保有する総口数を格納する変数
        foreach ($pastPriceRecords as $pastPriceRecord) {
            $purchasedUnits = $monthlyAmount / $pastPriceRecord['price'];   // 購入口数を計算

            $principal += $monthlyAmount;
            $totalUnits += $purchasedUnits;

            $asset = $totalUnits * $pastPriceRecord['price'];   // 毎月の総資産額を計算

            $result[] = [
                'month' => $pastPriceRecord['record_date'],
                'principal' => $principal,
                'assetValue' => (int) $asset,
            ];
        }

        return $result;
    }
}
