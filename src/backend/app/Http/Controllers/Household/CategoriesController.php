<?php

namespace App\Http\Controllers\Household;

use App\Http\Controllers\Controller;
use App\Http\Requests\Household\Categories\IndexRequest;
use App\Models\HouseholdCategory;
use Illuminate\Http\JsonResponse;

class CategoriesController extends Controller
{
    public function index(IndexRequest $request): JsonResponse
    {
        $type = $request->validated('type');
        $categories = [];

        if (isset($type)) {
            $categories = HouseholdCategory::query()
                ->select(['id', 'name', 'icon'])
                ->where('type', $type)
                ->orderBy('id')
                ->get();
        } else {
            $type = 'all';
            $categories = HouseholdCategory::query()
                ->select(['id', 'name', 'icon'])
                ->orderBy('id')
                ->get();
        }

        return response()->json([
            'data' => [
                'type' => $type,
                'categories' => $categories,
            ],
        ]);
    }
}
