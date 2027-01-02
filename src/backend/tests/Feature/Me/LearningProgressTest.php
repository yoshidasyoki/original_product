<?php

namespace Tests\Feature\Me;

use App\Models\Curriculum;
use App\Models\User;
use App\Models\UserLearningProgress;
use PHPUnit\Framework\Attributes\TestWith;
use Tests\DatabaseTestCase;

class LearningProgressTest extends DatabaseTestCase
{
    private const URL = '/api/me/learning-progress/curriculums';

    private User $user;

    private array $curriculums = [];

    protected function setUp(): void
    {
        parent::setUp();

        $titles = [
            '投資の基礎',
            '家計管理',
            '投資シミュレーション',
            '口座開設',
        ];

        $curriculums = [];
        $now = now();

        foreach ($titles as $index => $title) {
            $curriculums[] = [
                'title' => $title,
                'position' => $index + 1,
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }

        Curriculum::insert($curriculums);
        $this->curriculums = Curriculum::orderBy('position')->get()->all();
    }

    private function createProgress(
        User $user,
        string $status = 'not_started'
    ): void {
        foreach ($this->curriculums as $curriculum) {
            UserLearningProgress::create([
                'user_id' => $user->id,
                'curriculum_id' => $curriculum->id,
                'status' => $status,
            ]);
        }
    }

    // ログインユーザ本人の学習状況のみ閲覧できることを確認
    #[TestWith(['user'])] // 一般ユーザアカウントでテスト
    #[TestWith(['guest'])] // ゲストユーザアカウントでテスト
    public function test_list_only_shows_own_progress(string $role): void
    {
        $this->user = $this->loginAsUser($role);
        $this->createProgress($this->user);

        $other = $this->createUser();
        $this->createProgress($other, 'completed');

        $response = $this->getJson(self::URL)
            ->assertOk()
            ->assertJsonCount(4, 'data');

        foreach ($this->curriculums as $index => $curriculum) {
            $response->assertJsonPath("data.{$index}.id", $curriculum->id);
            $response->assertJsonPath("data.{$index}.status", 'not_started');
        }
    }

    // 学習状況の一括更新処理を確認
    #[TestWith(['user'])]
    #[TestWith(['guest'])]
    public function test_batch_update_saves_own_progress(string $role): void
    {
        $this->user = $this->loginAsUser($role);
        $this->createProgress($this->user);

        $other = $this->createUser();
        $this->createProgress($other);    // すべてnot_startedで登録

        $updateStatuses = [
            'completed',
            'not_started',
            'completed',
            'not_started',
        ];

        $form = [];
        foreach ($this->curriculums as $index => $curriculum) {
            $form[] = [
                'id' => $curriculum->id,
                'status' => $updateStatuses[$index],
            ];
        }

        // 自分の学習状況を更新
        $this->putJson(self::URL, ['curriculums' => $form])
            ->assertOk()
            ->assertJsonCount(4, 'data');

        foreach ($this->curriculums as $index => $curriculum) {
            // 自分の学習進捗は更新されていることを確認
            $this->assertDatabaseHas('user_learning_progress', [
                'user_id' => $this->user->id,
                'curriculum_id' => $curriculum->id,
                'status' => $updateStatuses[$index],
            ]);

            // 他のユーザーの学習進捗は更新されていないことを確認
            $this->assertDatabaseHas('user_learning_progress', [
                'user_id' => $other->id,
                'curriculum_id' => $curriculum->id,
                'status' => 'not_started',
            ]);
        }
    }

    // 特定カリキュラムの学習状況を更新できることを確認
    #[TestWith(['user'])]
    #[TestWith(['guest'])]
    public function test_can_update_single_curriculum(string $role): void
    {
        $this->user = $this->loginAsUser($role);
        $this->createProgress($this->user);

        $other = $this->createUser();
        $this->createProgress($other);

        $curriculum = $this->curriculums[1];    // 更新対象は2番目のカリキュラム

        $response = $this->patchJson(
            self::URL.'/'.$curriculum->id,
            ['status' => 'completed']
        );

        $response->assertOk()
            ->assertJsonPath('data.id', $curriculum->id)
            ->assertJsonPath('data.status', 'completed');

        // 自分の学習進捗を確認
        foreach ($this->curriculums as $index => $curriculum) {
            $expectedStatus = 'not_started';

            if ($index === 1) {
                $expectedStatus = 'completed';
            }

            $this->assertDatabaseHas('user_learning_progress', [
                'user_id' => $this->user->id,
                'curriculum_id' => $curriculum->id,
                'status' => $expectedStatus,
            ]);
        }

        // 他のユーザーの学習進捗を確認
        foreach ($this->curriculums as $curriculum) {
            $this->assertDatabaseHas('user_learning_progress', [
                'user_id' => $other->id,
                'curriculum_id' => $curriculum->id,
                'status' => 'not_started',
            ]);
        }
    }
}
