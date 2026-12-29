<?php

namespace App\Http\Controllers\Household;

use App\Http\Controllers\Controller;
use App\Http\Requests\Household\Summaries\IndexRequest;
use App\Http\Resources\Household\CategorySummaryResource;
use App\Http\Resources\Household\MonthlySummaryResource;
use App\Services\Household\MonthlySummaryCalculator;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;

class SummariesController extends Controller
{
    public function __construct(
        private readonly MonthlySummaryCalculator $calculator,
    ) {}

    public function index(IndexRequest $request): JsonResponse
    {
        $form = $request->validated();

        $month = $form['month'] ?? now()->format('Y-m');
        $type = $form['type'] ?? null;

        // 指定した年月の月初と月末の日付を取得
        $date = Carbon::createFromFormat('!Y-m', $month);
        $startDate = $date->copy()->startOfMonth()->toDateString();
        $endDate = $date->copy()->endOfMonth()->toDateString();

        // 家計簿のカテゴリごとの集計を取得
        $transactionsByCategory = $request->user()
            ->householdTransactions()
            ->with('householdCategory')
            ->whereBetween('record_date', [$startDate, $endDate])
            ->groupBy('household_category_id')
            ->selectRaw('household_category_id, SUM(amount) as total_amount')
            ->orderBy('total_amount', 'desc')
            ->get();

        // 収入、支出、収支の計算
        $summary = $this->calculator->calculate(
            $transactionsByCategory,
            'total_amount',
        );

        // 収支区分で絞り込み
        if ($type) {
            $transactionsByCategory = $transactionsByCategory
                ->where('householdCategory.type', $type)
                ->values();
        }

        return response()->json([
            'data' => [
                'period' => [
                    'year' => $date->year,
                    'month' => $date->month,
                ],
                'summary' => new MonthlySummaryResource($summary),
                'categorySummaries' => CategorySummaryResource::collection($transactionsByCategory),
            ],
        ]);
    }
}
