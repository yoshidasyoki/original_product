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
    #[TestWith(['user'])] // 一般ユーザアカウントでテスト
    #[TestWith(['guest'])] // ゲストユーザアカウントでテスト
    public function test_can_create_income(string $role): void
    {
        $this->user = $this->loginAsUser($role);
        $form = $this->createFormData($this->incomeCategory);

        $this->postJson(self::URL, $form)
            ->assertCreated()
            ->assertJsonPath('data.type', 'income');

        $this->assertDatabaseHas('household_transactions', [
            'user_id' => $this->user->id,
            'household_category_id' => $this->incomeCategory->id,
            'record_date' => '2025-04-12',
            'amount' => 1500,
            'memo' => '記録',
        ]);
    }

    // 支出を登録できることを確認
    #[TestWith(['user'])]
    #[TestWith(['guest'])]
    public function test_can_create_expense(string $role): void
    {
        $this->user = $this->loginAsUser($role);
        $form = $this->createFormData($this->expenseCategory);

        $this->postJson(self::URL, $form)
            ->assertCreated()
            ->assertJsonPath('data.type', 'expense');

        $this->assertDatabaseHas('household_transactions', [
            'user_id' => $this->user->id,
            'household_category_id' => $this->expenseCategory->id,
            'record_date' => '2025-04-12',
            'amount' => 1500,
            'memo' => '記録',
        ]);
    }

    // 必須項目が未入力の場合は登録できないことを確認
    #[TestWith(['user'])]
    #[TestWith(['guest'])]
    public function test_cannot_create_without_required_fields(string $role): void
    {
        $this->user = $this->loginAsUser($role);
        $form = [];

        $this->postJson(self::URL, $form)
            ->assertUnprocessable()
            ->assertJsonValidationErrors([
                'categoryId',
                'date',
                'amount',
            ]);

        $this->assertDatabaseCount('household_transactions', 0);
    }

    // 指定月の自分の収支データのみ取得できることを確認
    #[TestWith(['user'])]
    #[TestWith(['guest'])]
    public function test_can_get_own_transactions_for_requested_month(string $role): void
    {
        $this->user = $this->loginAsUser($role);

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

        // 他のユーザーのデータも登録
        $anotherUser = $this->createUser();
        $this->createTransaction(
            $anotherUser,
            $this->expenseCategory,
            400,
            '2025-04-10'
        );

        $this->getJson(self::URL.'?month=2025-04')
            ->assertOk()
            ->assertJsonCount(1, 'data.transactions')
            ->assertJsonPath(
                'data.transactions.0.id',
                $transaction->id
            );
    }

    // 自分の収支データの詳細を取得できることを確認
    #[TestWith(['user'])]
    #[TestWith(['guest'])]
    public function test_can_get_own_transaction(string $role): void
    {
        $this->user = $this->loginAsUser($role);
        $transaction = $this->createTransaction(
            $this->user,
            $this->expenseCategory,
            200
        );

        $this->getJson(self::URL.'/'.$transaction->id)
            ->assertOk()
            ->assertJsonPath('data.id', $transaction->id)
            ->assertJsonPath('data.amount', 200);
    }

    // 自分の収支データを更新できることを確認
    #[TestWith(['user'])]
    #[TestWith(['guest'])]
    public function test_can_update_own_transaction(string $role): void
    {
        $this->user = $this->loginAsUser($role);

        $transaction = $this->createTransaction(
            $this->user,
            $this->expenseCategory,
            200
        );
        $form = $this->createFormData($this->incomeCategory);

        $this->patchJson(self::URL.'/'.$transaction->id, $form)
            ->assertOk();

        $this->assertDatabaseHas('household_transactions', [
            'id' => $transaction->id,
            'household_category_id' => $this->incomeCategory->id,
            'record_date' => '2025-04-12',
            'amount' => 1500,
            'memo' => '記録',
        ]);
    }

    // 不正な金額が入力された場合は更新されないことを確認
    #[TestWith(['user'])]
    #[TestWith(['guest'])]
    public function test_cannot_update_with_invalid_amount(string $role): void
    {
        $this->user = $this->loginAsUser($role);

        $transaction = $this->createTransaction(
            $this->user,
            $this->expenseCategory,
            200
        );
        $form = $this->createFormData($this->incomeCategory);
        $form['amount'] = 0;

        $this->patchJson(self::URL.'/'.$transaction->id, $form)
            ->assertUnprocessable()
            ->assertJsonValidationErrors('amount');

        $this->assertDatabaseHas('household_transactions', [
            'id' => $transaction->id,
            'household_category_id' => $this->expenseCategory->id,
            'record_date' => '2025-04-10',
            'amount' => 200,
        ]);
    }

    // 自分の収支データを削除できることを確認
    #[TestWith(['user'])]
    #[TestWith(['guest'])]
    public function test_can_delete_own_transaction(string $role): void
    {
        $this->user = $this->loginAsUser($role);

        $transaction = $this->createTransaction(
            $this->user,
            $this->expenseCategory,
            200
        );

        $this->deleteJson(self::URL.'/'.$transaction->id)
            ->assertOk();

        $this->assertModelMissing($transaction);
    }

    // 他のユーザーの収支データにアクセスできないことを確認
    #[TestWith(['GET', 'user'])]
    #[TestWith(['GET', 'guest'])]
    #[TestWith(['PUT', 'user'])]
    #[TestWith(['PUT', 'guest'])]
    #[TestWith(['PATCH', 'user'])]
    #[TestWith(['PATCH', 'guest'])]
    #[TestWith(['DELETE', 'user'])]
    #[TestWith(['DELETE', 'guest'])]
    public function test_cannot_access_another_users_transaction(
        string $method,
        string $role
    ): void {
        $this->user = $this->loginAsUser($role);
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

        $this->json($method, self::URL.'/'.$transaction->id, $form)
            ->assertNotFound();

        $this->assertDatabaseHas('household_transactions', [
            'id' => $transaction->id,
            'user_id' => $anotherUser->id,
            'household_category_id' => $this->expenseCategory->id,
            'record_date' => '2025-04-10',
            'amount' => 200,
        ]);
    }
}
