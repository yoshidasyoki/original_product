<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\Household\CategoriesController;
use App\Http\Controllers\Household\SummariesController;
use App\Http\Controllers\Household\TransactionsController;
use App\Http\Controllers\Investment\PastSimulationsController;
use App\Http\Controllers\Investment\ProductsController;
use App\Http\Controllers\Me\AccountsController;
use App\Http\Controllers\Me\LearningProgressController;
use App\Http\Controllers\UsersController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

// ヘルスチェック
Route::get('/health', function () {
    return response()->json(['status' => 'OK'], 200);
});

// ---- 未ログイン状態で受け付けるリクエスト処理 ----
Route::middleware('guest:web')->group(function () {
    // ログイン認証
    Route::post('/login', [AuthController::class, 'login'])
        ->middleware('throttle:login');

    // ゲストログイン
    Route::post('/guest-login', [AuthController::class, 'guestLogin']);

    // ユーザー登録
    Route::post('/users', [UsersController::class, 'store'])
        ->middleware('throttle:account-register');
});

// ---- 認証が必要な処理 ----
Route::middleware(['auth:sanctum', 'throttle:api'])->group(function () {
    // ログアウト
    Route::post('/logout', [AuthController::class, 'logout']);

    // アカウント関連
    Route::controller(AccountsController::class)->group(function () {
        Route::get('/me', 'index');

        // ゲストユーザのアカウント管理は制限する
        Route::middleware('can:manage-guest-account')->group(function () {
            Route::patch('/me', 'update');
            Route::put('/me/password', 'updatePassword');
            Route::delete('/me', 'destroy');
        });
    });

    // 家計簿機能
    Route::apiResource('/household/transactions', TransactionsController::class);
    Route::get('/household/summaries', [SummariesController::class, 'index']);

    // 家計簿カテゴリ
    Route::get('/household/categories', [CategoriesController::class, 'index']);

    // 学習状況
    Route::controller(LearningProgressController::class)->group(function () {
        Route::get('/me/learning-progress/curriculums', 'index');
        Route::put('/me/learning-progress/curriculums', 'updateAll');
        Route::get('/me/learning-progress/curriculums/{id}', 'show')
            ->whereNumber('id');
        Route::patch('/me/learning-progress/curriculums/{id}', 'updateOne')
            ->whereNumber('id');
    });
});

// ---- 認証状態に関わらず実行可能な処理 ----
// 積立シミュレーション（過去実績）
Route::post('/investment/products/{product}/past-simulations', [PastSimulationsController::class, 'simulate'])
    ->middleware('throttle:simulate');
Route::get('/investment/products', [ProductsController::class, 'index'])
    ->middleware('throttle:api');
