<?php

namespace App\Services\Household;

use App\Models\HouseholdTransaction;
use Illuminate\Support\Collection;

class MonthlySummaryCalculator
{
    /**
     * @param  Collection<int, HouseholdTransaction>  $transactions
     * @return array{income: int, expense: int, balance: int}
     */
    public function calculate(
        Collection $transactions,
        string $amountKey = 'amount',
    ): array {
        $income = $transactions
            ->where('householdCategory.type', 'income')
            ->sum($amountKey);

        $expense = $transactions
            ->where('householdCategory.type', 'expense')
            ->sum($amountKey);

        return [
            'income' => $income,
            'expense' => $expense,
            'balance' => $income - $expense,
        ];
    }
}
