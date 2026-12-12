<?php

namespace App\Services\Investment;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Builder;

use App\Models\InvestmentProduct;
use App\Models\ExchangeRate;

/**
 * @phpstan-type SimulationForm array{
 *     startMonth: string,
 *     endMonth: string,
 *     monthlyAmount: int,
 *     currency: string
 * }
 *
 * @phpstan-type MonthlyResult array{
 *     month: string,
 *     principal: int,
 *     assetValue: int
 * }
 *
 * @phpstan-type SearchCondition array{
 *     name: string,
 *     searchDates: Builder<InvestmentProduct>,
 *     defaultCurrency: string,
 *     requestCurrency: string
 * }
 *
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
 *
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
 *
 * @phpstan-type SimulationResult array{
 *     name: string,
 *     startMonth: string,
 *     endMonth: string,
 *     monthlyAmount: int,
 *     contributionMonths: int,
 *     principal: int,
 *     assetValue: int,
 *     profit: int,
 *     currency: string,
 *     returnRate: float,
 *     simulationData: list<MonthlyResult>
 * }
 */

class PastSimulationsService
{
    /**
     * @param SimulationForm $form
     * @return SimulationResult
     */
    public function simulate(InvestmentProduct $product, array $form): array
    {
        // シミュレーションの実行条件を整理
        $searchCondition = $this->getSearchCondition($product, $form);

        // シミュレーションで用いる価格データを取得
        $pastPrices = $this->getPastPrices($searchCondition);

        // 扱う指数の通貨と積立通貨が異なる場合は為替換算を行う
        if ($searchCondition['requestCurrency'] !== $searchCondition['defaultCurrency']) {
            $dates = array_column($pastPrices['body'], 'record_date');
            $exchangeRates = $this->getExchangeRates(
                $dates,
                $searchCondition['defaultCurrency'],
                $searchCondition['requestCurrency']
            );
            $pastPrices = $this->convertRate($pastPrices, $exchangeRates);
        }

        // シミュレーション演算
        $result = $this->calcSimulate($pastPrices, (int) $form['monthlyAmount']);

        // 最終結果の集計
        $totalPrincipal = end($result)['principal'];
        $totalAssetValue = end($result)['assetValue'];

        return [
            'name' => $searchCondition['name'],
            'startMonth' => reset($result)['month'],
            'endMonth' => end($result)['month'],
            'monthlyAmount' => $form['monthlyAmount'],
            'contributionMonths' => count($result),
            'principal' => $totalPrincipal,
            'assetValue' => $totalAssetValue,
            'profit' => $totalAssetValue - $totalPrincipal,
            'currency' => $form['currency'],
            'returnRate' => $totalAssetValue / $totalPrincipal,
            'simulationData' => $result,
        ];
    }

    // シミュレーションの検索条件を整理するメソッド
    /**
     * @param SimulationForm $form
     * @return SearchCondition
     */
    private function getSearchCondition(InvestmentProduct $product, array $form): array
    {
        // market_pricesテーブルに登録されている月初データを配列で取得
        $startDate = Carbon::createFromFormat('!Y-m', $form['startMonth'])->startOfMonth();
        $endDate = Carbon::createFromFormat('!Y-m', $form['endMonth'])->endOfMonth();
        $monthlyFirstDates = InvestmentProduct::query()
            ->join(
                'market_prices',
                'investment_products.id',
                '=',
                'market_prices.investment_product_id'
            )
            ->join(
                'exchange_rates',
                'market_prices.record_date',
                '=',
                'exchange_rates.record_date'
            )
            ->where('investment_products.name', $product->name)
            ->where('exchange_rates.base_currency', $product->currency)
            ->whereBetween('market_prices.record_date', [$startDate, $endDate])
            ->selectRaw('MIN(market_prices.record_date)')
            ->groupByRaw(
                'YEAR(market_prices.record_date),
                MONTH(market_prices.record_date)'
            );

        // ファンドの名前と通貨情報、月初データを返す
        return [
            'name' => $product->name,
            'searchDates' => $monthlyFirstDates,
            'defaultCurrency' => $product->currency,
            'requestCurrency' => $form['currency'],
        ];
    }

    // 指定した条件の株価データを取得するメソッド
    /**
     * @param SearchCondition $searchCondition
     * @return PastPrices
     */
    private function getPastPrices(array $searchCondition): array
    {
        $simulationData = InvestmentProduct::query()
            ->join(
                'market_prices',
                'investment_products.id',
                '=',
                'market_prices.investment_product_id'
            )
            ->where('investment_products.name', $searchCondition['name'])
            ->whereIn('market_prices.record_date', $searchCondition['searchDates'])
            ->orderBy('market_prices.record_date')
            ->get([
                'price',
                'record_date',
            ])
            ->toArray();

        return [
            'metaData' => [
                'name' => $searchCondition['name'],
                'currency' => $searchCondition['defaultCurrency'],
            ],
            'body' => $simulationData,
        ];
    }

    // 指定した日付データの為替レートを取得するメソッド
    /**
     * @param list<string> $dates
     * @return ExchangeRates
     */
    private function getExchangeRates(array $dates, string $baseCurrency, string $quoteCurrency): array
    {
        $exchangeRates = ExchangeRate::query()
            ->whereIn('record_date', $dates)
            ->where('base_currency', $baseCurrency)
            ->where('quote_currency', $quoteCurrency)
            ->get(['record_date', 'rate',])
            ->keyBy('record_date')
            ->toArray();

        return [
            'metaData' => [
                'baseCurrency' => $baseCurrency,
                'quoteCurrency' => $quoteCurrency,
            ],
            'body' => [...$exchangeRates],
        ];
    }

    // ファンド・指数の通貨単位をリクエストの通貨に換算する
    /**
     * @param PastPrices $pastPrices
     * @param ExchangeRates $exchangeRates
     * @return PastPrices
     */
    private function convertRate(array $pastPrices, array $exchangeRates): array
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
     * @param PastPrices $pastPrices
     * @return list<MonthlyResult>
     */
    private function calcSimulate(array $pastPrices, int $monthlyAmount): array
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
