<?php

namespace Tests\Feature\Household;

use App\Models\HouseholdCategory;
use App\Models\HouseholdTransaction;
use App\Models\User;
use PHPUnit\Framework\Attributes\TestWith;
use Tests\DatabaseTestCase;

class SummariesTest extends DatabaseTestCase
{
    private const URL = '/api/household/summaries';

    private User $user;

    private HouseholdCategory $incomeCategory;

    private HouseholdCategory $foodCategory;

    private HouseholdCategory $transportCategory;

    protected function setUp(): void
    {
        parent::setUp();

        // 収入カテゴリ
        $this->incomeCategory = HouseholdCategory::create([
            'name' => '給与',
            'type' => 'income',
            'icon' => 'money',
        ]);

        // 支出カテゴリ（食費）
        $this->foodCategory = HouseholdCategory::create([
            'name' => '食費',
            'type' => 'expense',
            'icon' => 'food',
        ]);

        // 支出カテゴリ（交通費）
        $this->transportCategory = HouseholdCategory::create([
            'name' => '交通費',
            'type' => 'expense',
            'icon' => 'transport',
        ]);
    }

    // テスト用に家計簿データを作成するメソッド
    private function createTransaction(
        User $user,
        HouseholdCategory $category,
        int $amount,
        string $date = '2025-04-10'
    ): HouseholdTransaction {
        return HouseholdTransaction::create([
            'user_id' => $user->id,
            'household_category_id' => $category->id,
            'record_date' => $date,
            'amount' => $amount,
        ]);
    }

    // 指定月の自分の収支データのみカテゴリ別に集計されることを確認
    #[TestWith(['user'])] // 一般ユーザアカウントでテスト
    #[TestWith(['guest'])] // ゲストユーザアカウントでテスト
    public function test_can_get_monthly_summary(string $role): void
    {
        $this->user = $this->loginAsUser($role);

        // 集計対象の収入（給与）
        $this->createTransaction(
            $this->user,
            $this->incomeCategory,
            5000
        );

        // 集計対象の支出（食費）
        $this->createTransaction(
            $this->user,
            $this->foodCategory,
            200
        );

        $this->createTransaction(
            $this->user,
            $this->foodCategory,
            300
        );

        // 集計対象の支出（交通費）
        $this->createTransaction(
            $this->user,
            $this->transportCategory,
            600
        );

        $this->createTransaction(
            $this->user,
            $this->transportCategory,
            400
        );

        // 対象月以外の支出
        $this->createTransaction(
            $this->user,
            $this->foodCategory,
            400,
            '2025-03-10'
        );

        // 他のユーザーの支出も登録してテスト
        $anotherUser = $this->createUser();
        $this->createTransaction(
            $anotherUser,
            $this->foodCategory,
            900
        );

        // APIリクエスト
        $response = $this->getJson(self::URL.'?month=2025-04')
            ->assertOk();

        // 収支合計の検証
        $response
            ->assertJsonPath('data.summary.income', 5000)
            ->assertJsonPath('data.summary.expense', 1500)
            ->assertJsonPath('data.summary.balance', 3500);

        // カテゴリ数の検証
        $response->assertJsonCount(3, 'data.categorySummaries');

        // カテゴリ別集計データを取得
        $categorySummaries = $response->collect(
            'data.categorySummaries'
        );

        // 給与の集計結果を取得
        $incomeSummary = $categorySummaries->firstWhere(
            'categoryId',
            $this->incomeCategory->id
        );

        // 食費の集計結果を取得
        $foodSummary = $categorySummaries->firstWhere(
            'categoryId',
            $this->foodCategory->id
        );

        // 交通費の集計結果を取得
        $transportSummary = $categorySummaries->firstWhere(
            'categoryId',
            $this->transportCategory->id
        );

        // カテゴリ別の集計金額が正しいこと
        $this->assertSame(5000, $incomeSummary['totalAmount']);
        $this->assertSame(500, $foodSummary['totalAmount']);
        $this->assertSame(1000, $transportSummary['totalAmount']);
    }
}
