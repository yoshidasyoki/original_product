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
            ->join(
                'market_prices',
                'investment_products.id',
                '=',
                'market_prices.investment_product_id'
            )
            ->select(
                'investment_products.id',
                'name',
                'currency'
            )
            ->selectRaw('MIN(market_prices.record_date) AS startDate')
            ->selectRaw('MAX(market_prices.record_date) AS endDate')
            ->groupBy('investment_products.id')
            ->get();

        if ($name) {
            $products = $products->where('name', $name);
        }

        return response()->json([
            'data' => $products,
        ]);
    }
}
