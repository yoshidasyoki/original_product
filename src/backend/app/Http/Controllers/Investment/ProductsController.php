<?php

namespace App\Http\Controllers\Investment;

use App\Http\Controllers\Controller;
use App\Http\Requests\Investment\Products\IndexRequest;
use App\Models\InvestmentProduct;
use Illuminate\Http\JsonResponse;

class ProductsController extends Controller
{
    public function index(IndexRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $name = $validated['name'] ?? null;

        $products = InvestmentProduct::query()
            ->select('id', 'name', 'currency')
            ->has('marketPrices')
            ->withMin('marketPrices as startDate', 'record_date')
            ->withMax('marketPrices as endDate', 'record_date')
            ->get();

        if ($name) {
            $products = $products->where('name', $name);
        }

        return response()->json([
            'data' => $products,
        ]);
    }
}
