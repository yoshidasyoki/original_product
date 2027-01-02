<?php

namespace Tests\Feature\Household;

use App\Models\HouseholdCategory;
use PHPUnit\Framework\Attributes\TestWith;
use Tests\DatabaseTestCase;

class CategoriesTest extends DatabaseTestCase
{
    private const URL = '/api/household/categories';

    private HouseholdCategory $incomeCategory;

    private HouseholdCategory $expenseCategory;

    protected function setUp(): void
    {
        parent::setUp();

        $this->incomeCategory = HouseholdCategory::create([
            'name' => '給与',
            'type' => 'income',
            'icon' => 'money',
        ]);

        $this->expenseCategory = HouseholdCategory::create([
            'name' => '食費',
            'type' => 'expense',
            'icon' => 'food',
        ]);
    }

    // すべてのカテゴリを取得できることを確認
    #[TestWith(['user'])] // 一般ユーザアカウントでテスト
    #[TestWith(['guest'])] // ゲストユーザアカウントでテスト
    public function test_can_get_all_categories(string $role): void
    {
        $this->loginAsUser($role);

        $this->getJson(self::URL)
            ->assertOk()
            ->assertJsonCount(2, 'data.categories');
    }

    // 収入カテゴリのみ取得できることを確認
    #[TestWith(['user'])]
    #[TestWith(['guest'])]
    public function test_can_get_income_categories(string $role): void
    {
        $this->loginAsUser($role);

        $this->getJson(self::URL.'?type=income')
            ->assertOk()
            ->assertJsonCount(1, 'data.categories')
            ->assertJsonPath(
                'data.categories.0.id',
                $this->incomeCategory->id
            );
    }

    // 支出カテゴリのみ取得できることを確認
    #[TestWith(['user'])]
    #[TestWith(['guest'])]
    public function test_can_get_expense_categories(string $role): void
    {
        $this->loginAsUser($role);

        $this->getJson(self::URL.'?type=expense')
            ->assertOk()
            ->assertJsonCount(1, 'data.categories')
            ->assertJsonPath(
                'data.categories.0.id',
                $this->expenseCategory->id
            );
    }
}
