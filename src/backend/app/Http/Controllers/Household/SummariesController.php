<?php

namespace App\Http\Controllers\Household;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

use App\Http\Controllers\Controller;
use App\Http\Requests\Household\Summaries\IndexRequest;
use App\Models\HouseholdTransaction;

class SummariesController extends Controller
{
    public function index(IndexRequest $request): JsonResponse
    {
        $month = $request->query('month') ?? now()->format('Y-m');
        $type = $request->query('type') ?? null;

        // 指定した年月の月初と月末の日付を取得
        $date = Carbon::createFromFormat('!Y-m', $month);
        $startDate = $date->copy()->startOfMonth()->toDateString();
        $endDate = $date->copy()->endOfMonth()->toDateString();

        // 家計簿のカテゴリごとの集計を取得
        $summaries = HouseholdTransaction::query()
            ->with('householdCategory')
            ->where('user_id', $request->user()->id)
            ->whereBetween('record_date', [$startDate, $endDate])
            ->groupBy('household_category_id')
            ->selectRaw('household_category_id, SUM(amount) as total_amount')
            ->orderBy('total_amount', 'desc')
            ->get();

        // 取得結果を整形
        $result = $summaries->map(function ($summary) {
            return [
                'categoryId' => $summary->household_category_id,
                'categoryName' => $summary->householdCategory->name,
                'icon' => $summary->householdCategory->icon,
                'type' => $summary->householdCategory->type,
                'totalAmount' => (int) $summary->getAttribute('total_amount'),
            ];
        });

        // typeが指定されている場合は、指定されたtypeのデータのみを返す
        if ($type) {
            $result = $result->where('type', $type)->values();
        }

        // 収入、支出、収支の計算
        $income = $summaries
            ->where('householdCategory.type', 'income')
            ->sum('total_amount');

        $expense = $summaries
            ->where('householdCategory.type', 'expense')
            ->sum('total_amount');

        $balance = $income - $expense;

        return response()->json([
            'data' => [
                'period' => [
                    'year' => $date->year,
                    'month' => $date->month,
                ],
                'summary' => [
                    'income' => $income,
                    'expense' => $expense,
                    'balance' => $balance,
                ],
                'categorySummaries' => $result
            ]
        ]);
    }
}
