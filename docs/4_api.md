# API仕様書

## 概要

tsumi のバックエンドAPIの仕様を記載する。

## 目次
1. [共通仕様](#1-共通仕様)
2. [API一覧](#2-api一覧)
   - [認証](#認証)
   - [アカウント](#アカウント)
   - [学習進捗](#学習進捗)
   - [家計簿](#家計簿)
   - [投資シミュレーション](#投資シミュレーション)
3. [エラーレスポンス](#3-エラーレスポンス)
4. [レートリミット](#4-レートリミット)

## 1. 共通仕様

| 項目 | 内容 |
| --- | --- |
| データ形式 | JSON |
| Accept | application/json |
| Content-Type | application/json（JSONボディ送信時） |
| 認証方式 | Laravel Sanctum によるSPAセッション認証 |

認証が必要なAPIではセッションCookieを使用する。状態変更リクエストではCSRF対策を行う。必要に応じて `GET /sanctum/csrf-cookie` を実行して `X-XSRF-TOKEN` ヘッダーを送信する。

成功時は原則 `data` に結果を格納する。メッセージのみの応答もあり、204の場合はボディを返さない。エラー時は `message`にエラー内容を、バリデーションチェックによる入力エラー時は `errors` を返す。

## 2. API一覧

### 認証

| 概要 | メソッド | エンドポイント | 認証 | 認可 |
| --- | --- | --- | --- | --- |
| [ログイン](#api-01) | `POST` | `/api/login` | 不要 | なし |
| [ログアウト](#api-02) | `POST` | `/api/logout` | 不要 | なし |

### アカウント

| 概要 | メソッド | エンドポイント | 認証 | 認可 |
| --- | --- | --- | --- | --- |
| [ユーザ登録](#api-03) | `POST` | `/api/users` | 不要 | なし |
| [ユーザ情報取得](#api-04) | `GET` | `/api/me` | 必須 | 本人のみ |
| [ユーザ情報変更](#api-05) | `PATCH` | `/api/me` | 必須 | 本人のみ |
| [パスワード変更](#api-06) | `PUT` | `/api/me/password` | 必須 | 本人のみ |
| [ユーザ退会](#api-07) | `DELETE` | `/api/me` | 必須 | 本人のみ |

### 学習進捗

| 概要 | メソッド | エンドポイント | 認証 | 認可 |
| --- | --- | --- | --- | --- |
| [学習状況一括取得](#api-08) | `GET` | `/api/me/learning-progress/curriculums` | 必須 | 本人のみ |
| [学習状況一括編集](#api-09) | `PUT` | `/api/me/learning-progress/curriculums` | 必須 | 本人のみ |
| [学習状況部分取得](#api-10) | `GET` | `/api/me/learning-progress/curriculums/{id}` | 必須 | 本人のみ |
| [学習状況部分編集](#api-11) | `PATCH` | `/api/me/learning-progress/curriculums/{id}` | 必須 | 本人のみ |

### 家計簿

| 概要 | メソッド | エンドポイント | 認証 | 認可 |
| --- | --- | --- | --- | --- |
| [家計簿一覧取得](#api-12) | `GET` | `/api/household/transactions` | 必須 | 本人のみ |
| [収支明細の登録](#api-13) | `POST` | `/api/household/transactions` | 必須 | 本人のみ |
| [収支明細の取得](#api-14) | `GET` | `/api/household/transactions/{id}` | 必須 | 所有者のみ |
| [収支明細の編集](#api-15) | `PUT` | `/api/household/transactions/{id}` | 必須 | 所有者のみ |
| [収支明細の削除](#api-16) | `DELETE` | `/api/household/transactions/{id}` | 必須 | 所有者のみ |
| [家計簿支出・収入カテゴリ一覧取得](#api-17) | `GET` | `/api/household/categories` | 必須 | なし |
| [カテゴリ別収支集計](#household-summaries) | `GET` | `/api/household/summaries` | 必須 | 本人のみ |

### 投資シミュレーション

| 概要 | メソッド | エンドポイント | 認証 | 認可 |
| --- | --- | --- | --- | --- |
| [選択可能な情報の取得](#api-18) | `GET` | `/api/investment/products` | 不要 | なし |
| [積立シミュレーション（過去実績）](#api-19) | `POST` | `/api/investment/products/{id}/past-simulations` | 不要 | なし |
## API詳細

## 認証
<a id="api-01"></a>

### ログイン

`POST /api/login`

リクエストJSONから認証を行う

**認証：不要**

#### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `email` | string | 必須 | メールアドレス |
| `password` | string | 必須 | パスワード |

当初は`JWT`によるトークン認証を考えたが、Laravel公式として`Sanctum`を推奨していること（セッション/トーク認証両対応、`CSRF`対策なども比較的容易）もあり最終的には`Sanctum`によるセッション認証を採用。  
今回はWebアプリケーション向けAPIであるが、今後需要がある場合にはトークン認証方法も実装する。

#### リクエスト例
```json
{
  "email": "testuser@example.com",
  "password": "your_password"
}
```

#### レスポンス例（200 OK）
```json
{
  "message": "Login successful.",
  "data": {
    "id": 1,
    "name": "testuser",
    "email": "testuser@example.com"
  }
}
```

レスポンスについて、  
・認証に成功するとステータスコード`200`を返す。  
・認証失敗の場合はステータスコード`401`を返す。  
・ログイン中に再度ログインリクエストを受けた場合はセッションを再生成してログイン状態を保持する。

#### ステータスコード（案）

成功：`200`。主なエラー：`422`、`429`、`401`。

---
<a id="api-02"></a>

### ログアウト

`POST /api/logout`

ログアウト処理を行う

**認証：不要**

#### レスポンス例（200 OK）
```json
{
  "message": "Logged out successfully."
}
```

※ 未ログイン状態でログアウトのリクエストを受けた場合も上記の成功レスポンスを返すものとする。  
（処理後にログアウト状態にするという処理目的は達成されているため）

#### ステータスコード（案）

成功：`200`。主なエラー：`405`。

---

## アカウント
<a id="api-03"></a>

### ユーザ登録

`POST /api/users`

ユーザの新規登録を行う

**認証：不要**

#### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `name` | string | 必須 | ユーザ名 |
| `email` | string | 必須 | メールアドレス |
| `password` | string | 必須 | パスワード |
| `passwordConfirmation` | string | 必須 | 確認用パスワード |

#### リクエスト例
```json
{
  "name": "testuser",
  "email": "testuser@example.com",
  "password": "password123",
  "passwordConfirmation": "password123"
}
```

#### レスポンス例（201 Created）
```json
{
  "message": "User registered successfully.",
  "data": {
    "id": 1,
    "name": "testuser",
    "email": "testuser@example.com"
  }
}
```

#### ステータスコード（案）

成功：`201`。主なエラー：`422`、`429`。

---
<a id="api-04"></a>

### ユーザ情報取得

`GET /api/me`

現在ログイン中のユーザ情報を取得する

**認証：必須**

#### レスポンス例（200 OK）
```json
{
  "data": {
    "id": 1,
    "name": "テストユーザ",
    "email": "testuser@mail.com"
  }
}
```

#### ステータスコード（案）

成功：`200`。主なエラー：`401`。

---
<a id="api-05"></a>

### ユーザ情報変更

`PATCH /api/me`

ユーザ情報（ユーザ名とメールアドレス）の更新を行う

**認証：必須**

#### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `name` | string | 要確認 | ユーザ名 |
| `email` | string | 要確認 | メールアドレス |
| `password` | string | 必須 | 現在のパスワード |

#### リクエスト例
```json
{
  "name": "新しいユーザ名",
  "email": "newuser@mail.com",
  "password": "password"
}
```

#### レスポンス例（200 OK）
```json
{
  "message": "User personal info updated successfully",
  "data": {
    "id": 1,
    "name": "新しいユーザ名",
    "email": "newuser@mail.com"
  }
}
```

#### ステータスコード（案）

成功：`200`。主なエラー：`422`、`401`。

---
<a id="api-06"></a>

### パスワード変更

`PUT /api/me/password`

現在のパスワード確認と新パスワードの設定を行う

**認証：必須**

#### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `currentPassword` | string | 必須 | 現在のパスワード |
| `password` | string | 必須 | 新しいパスワード |
| `passwordConfirmation` | string | 必須 | 確認用パスワード |

#### リクエスト例：
```json
{
  "currentPassword": "oldPassword123",
  "password": "newPassword456",
  "passwordConfirmation": "newPassword456"
}
```

#### レスポンス例（200 OK）：
```json
{
  "message": "Password updated successfully."
}
```

#### ステータスコード（案）

成功：`200`。主なエラー：`422`、`401`。

---
<a id="api-07"></a>

### ユーザ退会

`DELETE /api/me`

ユーザの退会（アカウント情報の削除）処理を行う

**認証：必須**

#### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `password` | string | 必須 | 現在のパスワード |

> [!NOTE]
> ユーザ退会時にはパスワード入力を必須とする。

#### リクエスト例：
```json
{
  "password": "password123"
}
```

※ 処理に成功した場合はステータスコード`204 No Content`を返す

#### ステータスコード（案）

成功：`204`。主なエラー：`422`、`401`。

---

## 学習進捗
<a id="api-08"></a>

### 学習状況一括取得

`GET /api/me/learning-progress/curriculums`

学習ステータスを取得する

**認証：必須**

#### レスポンス例（200 OK）：
```json
{
  "data": [
    {
      "id": 1,
      "title": "投資とNISAについての基礎を知る",
      "status": "completed"
    },
    {
      "id": 2,
      "title": "投資可能額を把握する",
      "status": "completed"
    },
    {
      "id": 3,
      "title": "投資シミュレーション",
      "status": "not_started"
    },
    {
      "id": 4,
      "title": "NISA口座開設と商品選択",
      "status": "not_started"
    }
  ]
}
```

#### ステータスコード（案）

成功：`200`。主なエラー：`401`。

---
<a id="api-09"></a>

### 学習状況一括編集

`PUT /api/me/learning-progress/curriculums`

学習ステータスの編集を一括で行う

**認証：必須**

#### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `curriculums` | array | 必須 | カリキュラム一覧 |
| `curriculums[].id` | integer | 必須 | カリキュラムID |
| `curriculums[].status` | string | 必須 | not_started または completed |

#### リクエスト例：  
```json
{
  "curriculums": [
    {
      "id": 1,
      "status": "completed"
    },
    {
      "id": 2,
      "status": "completed"
    },
    {
      "id": 3,
      "status": "completed"
    },
    {
      "id": 4,
      "status": "not_started"
    }
  ]
}
```

> [!WARNING]
> `status`へは`not_started`（未着手）、`completed`（完了）の2つを設定する。
> 他のパラメータを格納した場合はエラーとして扱う。

#### レスポンス例：（200 OK）
```json
{
  "message": "Learning status updated successfully.",
  "data": [
    {
      "id": 1,
      "title": "投資とNISAについての基礎を知る",
      "status": "completed"
    },
    {
      "id": 2,
      "title": "投資可能額を把握する",
      "status": "completed"
    },
    {
      "id": 3,
      "title": "投資シミュレーション",
      "status": "completed"
    },
    {
      "id": 4,
      "title": "NISA口座開設と商品選択",
      "status": "not_started"
    }
  ]
}
```

#### ステータスコード（案）

成功：`200`。主なエラー：`422`、`401`。

---
<a id="api-10"></a>

### 学習状況部分取得

`GET /api/me/learning-progress/curriculums/{id}`

特定カリキュラムの学習ステータスを取得する

**認証：必須**

#### パスパラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `id` | integer | 必須 | 対象リソースのID |

#### レスポンス例：（200 OK）
```json
{
  "data": {
    "id": 3,
    "title": "投資シミュレーション",
    "status": "completed"
  }
}
```

#### ステータスコード（案）

成功：`200`。主なエラー：`401`、`404`。

---
<a id="api-11"></a>

### 学習状況部分編集

`PATCH /api/me/learning-progress/curriculums/{id}`

特定カリキュラムの学習ステータスの編集を行う

**認証：必須**

#### パスパラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `id` | integer | 必須 | 対象リソースのID |

#### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `status` | string | 必須 | not_started または completed |

#### リクエスト例：  
```json
{
  "status": "completed"
}
```

> [!WARNING]
> `status`へは`not_started`（未着手）、`completed`（完了）の2つを設定する。他のパラメータを格納した場合はエラーとして扱う。

#### レスポンス例：（200 OK）
```json
{
  "message": "Learning status updated successfully.",
  "data": {
    "id": 3,
    "title": "投資シミュレーション",
    "status": "completed"
  }
}
```

#### ステータスコード（案）

成功：`200`。主なエラー：`422`、`401`、`404`。

---

## 家計簿
<a id="api-12"></a>

### 家計簿一覧取得

`GET /api/household/transactions`

指定した月の家計簿データを取得する

**認証：必須**

#### クエリパラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `month` | string | 任意 | YYYY-MM。省略時はアクセス時の月で取得 |

リクエスト：  
以下のようにクエリパラメータをつけて取得する年月を指定する。  
2026年10月データを取得の場合 → `/api/household/transactions?month=2026-10`    
※ クエリパラメータを省略した場合はアクセス時の月データを取得する

#### レスポンス例（200 OK）
```json
{
  "data": {
    "period": {
      "year": 2026,
      "month": 10
    },
    "summary": {
      "income": 200000,
      "expense": 5415,
      "balance": 194585
    },
    "transactions": [
      {
        "id": 1,
        "date": "2026-10-24",
        "type": "expense",
        "category": {
          "id": 1,
          "name": "食費",
          "icon": "utensils"
        },
        "memo": "イオンモール幕張",
        "amount": 5415
      },
      {
        "id": 2,
        "date": "2026-10-20",
        "type": "income",
        "category": {
          "id": 14,
          "name": "給料",
          "icon": "briefcase"
        },
        "memo": "10月分給与",
        "amount": 200000
      }
    ]
  }
}
```

#### ステータスコード（案）

成功：`200`。主なエラー：`401`。

---
<a id="api-13"></a>

### 収支明細の登録

`POST /api/household/transactions`

収支明細の登録を行う

**認証：必須**

#### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `date` | string | 必須 | YYYY-MM-DD |
| `categoryId` | integer | 必須 | カテゴリID |
| `memo` | string または null | 任意 | メモ |
| `amount` | integer | 必須 | 正の整数 |

#### リクエスト例
```json
{
  "date": "2026-10-25",
  "categoryId": 1,
  "memo": "スーパーで買い物",
  "amount": 3500
}
```

#### レスポンス例（201 Created）
```json
{
  "message": "Household entry created successfully.",
  "data": {
    "id": 1,
    "date": "2026-10-25",
    "type": "expense",
    "category": {
      "id": 1,
      "name": "食費",
      "icon": "utensils"
    },
    "memo": "スーパーで買い物",
    "amount": 3500
  }
}
```

#### ステータスコード（案）

成功：`201`。主なエラー：`422`、`401`。

---
<a id="api-14"></a>

### 収支明細の取得

`GET /api/household/transactions/{id}`

指定した収支明細データを取得する

**認証：必須**

#### パスパラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `id` | integer | 必須 | 対象リソースのID |

#### レスポンス例（200 OK）
```json
{
  "data": {
    "id": 1,
    "date": "2026-10-24",
    "type": "expense",
    "category": {
      "id": 1,
      "name": "食費",
      "icon": "utensils"
    },
    "memo": "イオンモール幕張",
    "amount": 5600
  }
}
```

#### ステータスコード（案）

成功：`200`。主なエラー：`401`、`404`、`403`。

---
<a id="api-15"></a>

### 収支明細の編集

`PUT /api/household/transactions/{id}`

指定した収支明細データの編集を行う

**認証：必須**

#### パスパラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `id` | integer | 必須 | 対象リソースのID |

#### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `date` | string | 必須 | YYYY-MM-DD |
| `categoryId` | integer | 必須 | カテゴリID |
| `memo` | string または null | 任意 | メモ |
| `amount` | integer | 必須 | 正の整数 |

#### リクエスト例
```json
{
  "date": "2026-10-24",
  "categoryId": 1,
  "memo": "イオンモール幕張",
  "amount": 6000
}
```

#### レスポンス例（200 OK）
```json
{
  "message": "Household entry updated successfully.",
  "data": {
    "id": 1,
    "date": "2026-10-24",
    "type": "expense",
    "category": {
      "id": 1,
      "name": "食費",
      "icon": "utensils"
    },
    "memo": "イオンモール幕張",
    "amount": 6000
  }
}
```

#### ステータスコード（案）

成功：`200`。主なエラー：`422`、`401`、`404`、`403`。

---
<a id="api-16"></a>

### 収支明細の削除

`DELETE /api/household/transactions/{id}`

指定した収支明細データの削除を行う

**認証：必須**

#### パスパラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `id` | integer | 必須 | 対象リソースのID |

※ 削除に成功した場合は`204 No Content`を返す

#### ステータスコード（案）

成功：`204`。主なエラー：`401`、`404`、`403`。

---
<a id="api-17"></a>

### 家計簿支出・収入カテゴリ一覧取得

`GET /api/household/categories`

DBに登録されている家計簿の支出・収入カテゴリを取得する（家計簿登録画面のカテゴリ欄で使用する）

**認証：必須**

#### クエリパラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `type` | string | 任意 | income または expense。省略時は両方 |

#### `expense`レスポンス例（200 OK） 
```json
{
  "data": {
    "type": "expense",
    "categories": [
      {
        "id": 1,
        "name": "食費",
        "icon": "utensils"
      },
      {
        "id": 2,
        "name": "日用品",
        "icon": "shopping-bag"
      },
      {
        "id": 3,
        "name": "衣服",
        "icon": "shirt"
      },
      {
        "id": 4,
        "name": "美容",
        "icon": "scissors"
      }
    ]
  }
}
```

#### `income`レスポンス例（200 OK）
```json
{
  "data": {
    "type": "income",
    "categories": [
      {
        "id": 14,
        "name": "給料",
        "icon": "briefcase"
      },
      {
        "id": 15,
        "name": "おこづかい",
        "icon": "wallet"
      },
      {
        "id": 16,
        "name": "賞与",
        "icon": "gift"
      },
      {
        "id": 17,
        "name": "その他",
        "icon": "piggy-bank"
      }
    ]
  }
}
```
※ クエリパラメータ`type`の部分を省略した場合は`expense`と`income`両方のデータを返す

#### ステータスコード（案）

成功：`200`。主なエラー：`401`。

---

<a id="household-summaries"></a>

### カテゴリ別収支集計

`GET /api/household/summaries`

指定月のカテゴリ別収支合計を取得する。認証必須。

| クエリ | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `month` | string | 要確認 | YYYY-MM |
| `type` | string | 要確認 | income または expense |

#### レスポンス例：
```json
{
  "data": {
    "period": {
      "year": 2026,
      "month": 12
    },
    "summary": {
      "income": 0,
      "expense": 57663,
      "balance": -57663
    },
    "categorySummaries": [
      {
        "categoryId": 12,
        "categoryName": "旅行",
        "icon": "plane",
        "type": "expense",
        "totalAmount": "30000"
      },
      {
        "categoryId": 1,
        "categoryName": "食費",
        "icon": "utensils",
        "type": "expense",
        "totalAmount": "23133"
      },
      {
        "categoryId": 9,
        "categoryName": "交通費",
        "icon": "train-front",
        "type": "expense",
        "totalAmount": "4000"
      },
      {
        "categoryId": 2,
        "categoryName": "日用品",
        "icon": "shopping-basket",
        "type": "expense",
        "totalAmount": "530"
      }
    ]
  }
}
```

## 投資シミュレーション
<a id="api-18"></a>

### 選択可能な情報の取得

`GET /api/investment/products`

積立シミュレーションで選択できる指数・株価と期間を返す

**認証：不要**

#### レスポンス例（200 OK）：
```json
{
  "data": [
    {
      "id": 1,
      "name": "sp500tr",
      "currency": "USD",
      "startPeriod": "2000-01-01",
      "endPeriod": "2026-10-31"
    }
  ]
}
```

#### ステータスコード（案）

成功：`200`

---
<a id="api-19"></a>

### 積立シミュレーション（過去実績）

`POST /api/investment/products/{id}/past-simulations`

過去の指定した期間と積立投資額を入力すると、毎月の価額の変動と最終的な運用結果を取得する

**認証：不要**

#### パスパラメータ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `id` | integer | 必須 | 対象リソースのID |

#### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `startMonth` | string | 必須 | YYYY-MM |
| `endMonth` | string | 必須 | YYYY-MM、開始月以降 |
| `monthlyAmount` | integer | 必須 | 正の整数 |
| `currency` | string | 必須 | 通貨コード（対応値は要確認） |

> [!NOTE]
> `{id}`の部分は、積立シミュレーションで選択できる指数・株価の`id`が入る。  
> 先述の`/api/investment/products`にて得られるid情報を格納する

計算条件をJSON形式で受け付け、条件追加に対応しやすくするためPOSTを採用する。

#### リクエスト例
```json
{
  "startMonth": "2010-01",
  "endMonth": "2010-02",
  "monthlyAmount": 50000,
  "currency": "JPY"
}
```

#### レスポンス例（200 OK）
```json
{
  "data": {
    "conditions": {
      "name": "sp500tr",
      "startMonth": "2010-01-04",
      "endMonth": "2010-02-01",
      "monthlyAmount": 50000,
      "contributionMonths": 2
    },
    "summary": {
      "principal": 100000,
      "assetValue": 96864,
      "profit": -3136,
      "currency": "JPY",
      "returnRate": 0.96864
    },
    "chart": [
      {
        "month": "2010-01-04",
        "principal": 50000,
        "assetValue": 50000
      },
      {
        "month": "2010-02-01",
        "principal": 100000,
        "assetValue": 96864
      }
    ]
  }
}
```

- `principal`は総積立額
- `assetValue`はシミュレーション終了日時での最終的な総資産額
- `profit`は運用益
- `returnRate` は評価額 / 元本の比率。

#### ステータスコード（案）

成功：`200`。主なエラー：`422`、`404`、`429`。

---

## 3. エラーレスポンス

| HTTPコード | 意味 | メッセージ例 |
| --- | --- | --- |
| 400 | 不正なリクエスト | Invalid request. |
| 401 | 未認証・認証失敗 | Authentication required. |
| 403 | 認可エラー | You do not have permission to perform this action. |
| 404 | リソースが存在しない | The requested resource was not found. |
| 405 | 許可されないHTTPメソッド | The requested method is not allowed. |
| 422 | バリデーションエラー | Validation failed. |
| 429 | レートリミット超過 | Too many requests. Please try again later. |

### 通常のエラー（例は401エラーのもの）

```json
{
  "message": "Authentication required."
}
```

### バリデーションエラー例（422）

```json
{
  "message": "Validation failed.",
  "errors": {
    "password": ["パスワードは8文字以上で設定してください。"]
  }
}
```

## 4. レートリミット
セキュリティやサーバへの負荷抑制を目的に操作に応じてレートリミット設定している。設定値は以下の通り。  
- 一般的な処理：60回/分
- ログイン処理：5回/分  
- ユーザ登録：10回/分  
- シミュレーション処理：10回/分  

なお上限回数を超えてアクセスした場合は、一定時間操作を行えないようにする。
