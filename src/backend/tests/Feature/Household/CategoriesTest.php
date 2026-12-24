<?php

namespace Tests\Feature\Household;

use App\Models\HouseholdCategory;
use Tests\DatabaseTestCase;

class CategoriesTest extends DatabaseTestCase
{
    private const URL = '/api/household/categories';

    private HouseholdCategory $incomeCategory;

    private HouseholdCategory $expenseCategory;

    protected function setUp(): void
    {
        parent::setUp();

        $user = $this->createUser();
        $this->actingAs($user);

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

    // すべてのカテゴリを取得できること
    public function test_can_get_all_categories(): void
    {
        $response = $this->getJson(self::URL);

        $response->assertOk();
        $response->assertJsonCount(2, 'data.categories');

        $categoryIds = $response->json('data.categories.*.id');

        $this->assertEqualsCanonicalizing([
            $this->incomeCategory->id,
            $this->expenseCategory->id,
        ], $categoryIds);
    }

    // 収入カテゴリのみ取得できること
    public function test_can_get_income_categories(): void
    {
        $response = $this->getJson(self::URL.'?type=income');

        $response->assertOk();
        $response->assertJsonCount(1, 'data.categories');
        $response->assertJsonPath(
            'data.categories.0.id',
            $this->incomeCategory->id
        );
    }

    // 支出カテゴリのみ取得できること
    public function test_can_get_expense_categories(): void
    {
        $response = $this->getJson(self::URL.'?type=expense');

        $response->assertOk();
        $response->assertJsonCount(1, 'data.categories');
        $response->assertJsonPath(
            'data.categories.0.id',
            $this->expenseCategory->id
        );
    }
}
