<?php

namespace Tests\Feature\Household;

use App\Models\HouseholdCategory;
use App\Models\HouseholdTransaction;
use App\Models\User;
use PHPUnit\Framework\Attributes\TestWith;
use Tests\DatabaseTestCase;

class TransactionsTest extends DatabaseTestCase
{
    private const URL = '/api/household/transactions';

    private User $user;

    private HouseholdCategory $incomeCategory;

    private HouseholdCategory $expenseCategory;

    protected function setUp(): void
    {
        parent::setUp();

        // ログインユーザーの作成
        $this->user = $this->createUser();
        $this->actingAs($this->user);

        // 収入カテゴリの作成
        $this->incomeCategory = HouseholdCategory::create([
            'name' => '給与',
            'type' => 'income',
            'icon' => 'money',
        ]);

        // 支出カテゴリの作成
        $this->expenseCategory = HouseholdCategory::create([
            'name' => '食費',
            'type' => 'expense',
            'icon' => 'food',
        ]);
    }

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

    private function createFormData(HouseholdCategory $category): array
    {
        return [
            'categoryId' => $category->id,
            'date' => '2025-04-12',
            'amount' => 1500,
            'memo' => '記録',
        ];
    }

    // 収入を登録できることを確認
    public function test_can_create_income(): void
    {
        $form = $this->createFormData($this->incomeCategory);
        $response = $this->postJson(self::URL, $form);

        $response->assertCreated();
        $response->assertJsonPath('data.type', 'income');
        $this->assertDatabaseHas('household_transactions', [
            'user_id' => $this->user->id,
            'household_category_id' => $this->incomeCategory->id,
            'record_date' => '2025-04-12',
            'amount' => 1500,
            'memo' => '記録',
        ]);
    }

    // 支出を登録できることを確認
    public function test_can_create_expense(): void
    {
        $form = $this->createFormData($this->expenseCategory);
        $response = $this->postJson(self::URL, $form);

        $response->assertCreated();
        $response->assertJsonPath('data.type', 'expense');
        $this->assertDatabaseHas('household_transactions', [
            'user_id' => $this->user->id,
            'household_category_id' => $this->expenseCategory->id,
            'record_date' => '2025-04-12',
            'amount' => 1500,
            'memo' => '記録',
        ]);
    }

    // 必須項目が未入力の場合は登録できないことを確認
    public function test_cannot_create_without_required_fields(): void
    {
        $form = [];
        $response = $this->postJson(self::URL, $form);

        $response->assertUnprocessable();
        $response->assertJsonValidationErrors([
            'categoryId',
            'date',
            'amount',
        ]);

        $this->assertDatabaseCount('household_transactions', 0);
    }

    // 指定月の自分の収支データのみ取得できることを確認
    public function test_can_get_own_transactions_for_requested_month(): void
    {
        // 取得対象のデータ
        $transaction = $this->createTransaction(
            $this->user,
            $this->expenseCategory,
            200,
            '2025-04-10'
        );

        // 対象月以外のデータ
        $this->createTransaction(
            $this->user,
            $this->expenseCategory,
            300,
            '2025-05-10'
        );

        // 他のユーザーのデータ
        $anotherUser = $this->createUser();

        $this->createTransaction(
            $anotherUser,
            $this->expenseCategory,
            400,
            '2025-04-10'
        );

        $response = $this->getJson(self::URL.'?month=2025-04');

        $response->assertOk();
        $response->assertJsonCount(1, 'data.transactions');
        $response->assertJsonPath(
            'data.transactions.0.id',
            $transaction->id
        );
    }

    // 自分の収支データの詳細を取得できることを確認
    public function test_can_get_own_transaction(): void
    {
        $transaction = $this->createTransaction(
            $this->user,
            $this->expenseCategory,
            200
        );

        $response = $this->getJson(
            self::URL.'/'.$transaction->id
        );

        $response->assertOk();
        $response->assertJsonPath('data.id', $transaction->id);
        $response->assertJsonPath('data.amount', 200);
    }

    // 自分の収支データを更新できることを確認
    public function test_can_update_own_transaction(): void
    {
        $transaction = $this->createTransaction(
            $this->user,
            $this->expenseCategory,
            200
        );

        $form = $this->createFormData($this->incomeCategory);

        $response = $this->patchJson(
            self::URL.'/'.$transaction->id,
            $form
        );

        $response->assertOk();

        $this->assertDatabaseHas('household_transactions', [
            'id' => $transaction->id,
            'household_category_id' => $this->incomeCategory->id,
            'record_date' => '2025-04-12',
            'amount' => 1500,
            'memo' => '記録',
        ]);
    }

    // 不正な金額が入力された場合は更新されないことを確認
    public function test_cannot_update_with_invalid_amount(): void
    {
        $transaction = $this->createTransaction(
            $this->user,
            $this->expenseCategory,
            200
        );

        $form = $this->createFormData($this->incomeCategory);
        $form['amount'] = 0;

        $response = $this->patchJson(
            self::URL.'/'.$transaction->id,
            $form
        );

        $response->assertUnprocessable();
        $response->assertJsonValidationErrors('amount');

        $this->assertDatabaseHas('household_transactions', [
            'id' => $transaction->id,
            'household_category_id' => $this->expenseCategory->id,
            'record_date' => '2025-04-10',
            'amount' => 200,
        ]);
    }

    // 自分の収支データを削除できることを確認
    public function test_can_delete_own_transaction(): void
    {
        $transaction = $this->createTransaction(
            $this->user,
            $this->expenseCategory,
            200
        );

        $response = $this->deleteJson(
            self::URL.'/'.$transaction->id
        );

        $response->assertOk();

        $this->assertModelMissing($transaction);
    }

    // 他のユーザーの収支データにアクセスできないことを確認
    #[TestWith(['GET'])]
    #[TestWith(['PUT'])]
    #[TestWith(['PATCH'])]
    #[TestWith(['DELETE'])]
    public function test_cannot_access_another_users_transaction(
        string $method
    ): void {
        $anotherUser = $this->createUser();

        $transaction = $this->createTransaction(
            $anotherUser,
            $this->expenseCategory,
            200
        );

        $form = [];

        if ($method === 'PUT' || $method === 'PATCH') {
            $form = $this->createFormData($this->incomeCategory);
        }

        $response = $this->json(
            $method,
            self::URL.'/'.$transaction->id,
            $form
        );

        $response->assertForbidden();

        $this->assertDatabaseHas('household_transactions', [
            'id' => $transaction->id,
            'user_id' => $anotherUser->id,
            'household_category_id' => $this->expenseCategory->id,
            'record_date' => '2025-04-10',
            'amount' => 200,
        ]);
    }
}
