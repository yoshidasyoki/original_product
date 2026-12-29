<?php

namespace App\Http\Controllers\Me;

use App\Http\Controllers\Controller;
use App\Http\Requests\LearningProgress\UpdateAllRequest;
use App\Http\Requests\LearningProgress\UpdateOneRequest;
use App\Http\Resources\Me\LearningProgressResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LearningProgressController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $result = $request->user()
            ->learningProgress()
            ->with('curriculum')
            ->get();

        return response()->json([
            'data' => LearningProgressResource::collection($result),
        ]);
    }

    public function updateAll(UpdateAllRequest $request): JsonResponse
    {
        $form = $request->validated();
        $curriculumIds = array_column($form['curriculums'], 'id');

        // 一括更新用にデータを組み立て
        $progress = [];
        foreach ($form['curriculums'] as $curriculum) {
            $progress[] = [
                'user_id' => $request->user()->id,
                'curriculum_id' => $curriculum['id'],
                'status' => $curriculum['status'],
            ];
        }

        // 学習状況を一括更新
        $request->user()
            ->learningProgress()
            ->upsert(
                $progress,
                ['user_id', 'curriculum_id'],
                ['status']
            );

        // 更新後の学習状況を取得
        $result = $request->user()
            ->learningProgress()
            ->with('curriculum')
            ->whereIn('curriculum_id', $curriculumIds)
            ->get();

        return response()->json([
            'message' => 'Learning status updated successfully.',
            'data' => LearningProgressResource::collection($result),
        ]);
    }

    public function updateOne(UpdateOneRequest $request, int $id): JsonResponse
    {
        $form = $request->validated();

        // 更新対象を取得
        $target = $request->user()
            ->learningProgress()
            ->where('curriculum_id', $id)
            ->firstOrFail();

        // 学習ステータス更新
        $target->update([
            'status' => $form['status'],
        ]);

        return response()->json([
            'message' => 'Learning status updated successfully.',
            'data' => new LearningProgressResource($target),
        ]);
    }

    public function show(Request $request, int $id): JsonResponse
    {
        $target = $request->user()
            ->learningProgress()
            ->where('curriculum_id', $id)
            ->firstOrFail();

        return response()->json([
            'data' => new LearningProgressResource($target),
        ]);
    }
}
