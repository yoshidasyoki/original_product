# 設計

このセクションでは以下の目次項目について検討を行い、開発アプリの設計を行う。

## 目次
1. [画面遷移図・ワイヤフレーム](#1-画面遷移図ワイヤフレーム)
2. [DB設計・テーブル定義書](#2-db設計テーブル定義書)
    - [論理設計](#論理設計)  
    - [物理設計](#物理設計)  
    - [テーブル定義書](#テーブル定義書)  
3. [システム設計](#3-システム設計)
4. [API設計](#4-api設計)
    - [ログイン認証](#ログイン認証)  
    - [アカウント関連](#アカウント関連)  
    - [家計簿](#家計簿)  
    - [シミュレーション](#シミュレーション)
    - [エラーレスポンス](#エラーレスポンス)
5. [UI・UX設計](#5-uiux設計)
6. [その他](#6-その他)
    - [積立シミュレーション（過去実績）について](#積立シミュレーション過去実績について) 

## 1. 画面遷移図・ワイヤフレーム
Figmaを用いて実施。  
プロトタイプモードで各画面への遷移を記述

[Figma 画面遷移図](https://www.figma.com/design/Zyym1C7jcZUdOiFpux4ScC/NISA%E3%82%A2%E3%83%97%E3%83%AA?node-id=37-124&t=y3eO2zcC6E7Z1OXm-1)  

※ 使用予定の外部リンク
#### ステップ１：積立投資とNISAの基礎
- [ソニー生命 積立投資とは？](https://www.sonylife.co.jp/media/manavi/51/)  
- [金融庁 資産形成の基本](https://www.fsa.go.jp/policy/nisa2/invest/)  

#### ステップ３：投資シミュレーション
- [金融庁 NISAの活用事例](https://www.fsa.go.jp/policy/nisa2/example/)
- [金融庁 ライフプランシミュレーター](https://www.fsa.go.jp/policy/nisa2/lifeplan-simulator/)
- [金融庁 つみたてシミュレーター](https://www.fsa.go.jp/policy/nisa2/tsumitate-simulator/)

## 2. DB設計・テーブル定義書
### 論理設計
<img width="545" height="332" alt="image" src="https://github.com/user-attachments/assets/32d485b9-90d3-4da0-a793-82a3c8672a9b" />

### 物理設計
<img width="559" height="332" alt="image" src="https://github.com/user-attachments/assets/f3e1cccd-adbf-4889-9d33-530c61fd530b" />

### テーブル定義書
※ 文字コードはすべてMySQL8.4の標準である`utf8mb4`とする

#### 1. usersテーブル
| カラム名        | データ型          | NOT NULL | キー    | 初期値             | AUTO INCREMENT |
| ------------     | ---------------- | ------- | ------- | ----------------- | -------------- |
| id               | BIGINT UNSIGNED  | YES     | PRIMARY |                   | YES            |
| name             | VARCHAR(50)      | YES     |         |                   |                |
| email            | VARCHAR(255)     | YES     | UNIQUE  |                   |                |
| password         | VARCHAR(100)     | YES     |         |                   |                |
| created_at       | TIMESTAMP        | NO      |         |                   |                |
| updated_at       | TIMESTAMP        | NO      |         |                   |                |

※ `password`にはハッシュ値が入る

#### 2. user_learning_progressテーブル
| カラム名          | データ型          | NOT NULL | キー            | 初期値             | AUTO INCREMENT |
| ------------------ | ---------------- | ------- | ---------------- | ----------------- | -------------- |
| id                 | BIGINT UNSIGNED  | YES     | PRIMARY          |                   | YES            |
| user_id            | BIGINT UNSIGNED  | YES     | FOREIGN, UNIQUE  |                   |                |
| curriculum_id      | BIGINT UNSIGNED  | YES     | FOREIGN, UNIQUE  |                   |                |
| status             | VARCHAR(30)      | YES     | ENUM             | not_started       |                |
| created_at         | TIMESTAMP        | NO      |                  |                   |                |
| updated_at         | TIMESTAMP        | NO      |                  |                   |                |

※ 一意制約について  
本テーブルでは`user_id`と`curriculum_step_id`を複合一意制約として定義する

※ ENUM制約について
`not_started`と`completed`の2値を登録する形とする

※ 外部キー制約について
1. `user_id`は`users.id`を参照する外部キー  
2. `users`テーブルの特定ユーザで削除操作が行われた場合には本テーブルの該当ユーザ情報についても削除する  
（`ON DELETE CASCADE`で外部キー制約を設定する）

#### 3. curriculumsテーブル
| カラム名        | データ型          | NOT NULL | キー          | 初期値             | AUTO INCREMENT |
| ------------     | ---------------- | ------- | -------------- | ----------------- | -------------- |
| id               | BIGINT UNSIGNED  | YES     | PRIMARY        |                   | YES            |
| title            | VARCHAR(100)     | YES     |                |                   |                |
| position         | BIGINT UNSIGNED  | YES     | UNIQUE, CHECK  |                   |                |
| created_at       | TIMESTAMP        | NO      |                |                   |                |
| updated_at       | TIMESTAMP        | NO      |                |                   |                |

※ CHECK制約について  
0より大きい数字のみ保存を許可する

#### 4. household_transactionsテーブル
| カラム名              | データ型         | NOT NULL | キー    | 初期値             | AUTO INCREMENT |
| --------------------- | ---------------- | ------- | ------- | ----------------- | -------------- |
| id                    | BIGINT UNSIGNED　| YES     | PRIMARY |                   | YES            |
| user_id               | BIGINT UNSIGNED  | YES     | FOREIGN |                   |                |
| household_category_id | BIGINT UNSIGNED  | YES     | FOREIGN |                   |                |
| record_date           | DATE             | YES     |         |                   |                |
| memo                  | VARCHAR(50)      | NO      |         |                   |                |
| amount                | INTEGER          | YES     | CHECK   |                   |                |
| created_at            | TIMESTAMP        | NO      |         |                   |                |
| updated_at            | TIMESTAMP        | NO      |         |                   |                |

※ CHECK制約について  
0より大きい数字のみ保存を許可する

※ 外部キー制約について  
1. `user_id`は`users.id`を参照する外部キー  
2. `users`テーブルの特定ユーザで削除操作が行われた場合には本テーブルの該当ユーザ情報についても削除する  
（`ON DELETE CASCADE`で外部キー制約を設定する）
3. `household_category_id`は`household_categories.id`を参照する外部キー
4. 使用されている`household_category_id`がある場合、`household_categories`テーブルの該当idの削除・更新は許可しない  
（`NO ACTION`相当。MySQLのデフォルト設定とする）

#### 5. household_categoriesテーブル
| カラム名        | データ型          | NOT NULL | キー        | 初期値             | AUTO INCREMENT |
| ------------     | ---------------- | ------- | ------------ | ----------------- | -------------- |
| id               | BIGINT UNSIGNED  | YES     | PRIMARY      |                   | YES            |
| name             | VARCHAR(50)      | YES     | UNIQUE       |                   |                |
| type             | VARCHAR(30)      | YES     | ENUM, UNIQUE |                   |                |
| icon             | VARCHAR(50)      | YES     |              |                   |                |
| created_at       | TIMESTAMP        | NO      |              |                   |                |
| updated_at       | TIMESTAMP        | NO      |              |                   |                |

※ ENUM制約について  
`income`と`expense`の2値を登録する形とする

※ UNIQUE制約について
`name`と`type`の複合制約として定義する

※ 今回はユーザがカテゴリを追加することは不可能とする

#### 6. investment_productsテーブル
| カラム名        | データ型          | NOT NULL | キー    | 初期値             | AUTO INCREMENT |
| ------------     | ---------------- | ------- | ------- | ----------------- | -------------- |
| id               | BIGINT UNSIGNED  | YES     | PRIMARY |                   | YES            |
| name             | VARCHAR(100)     | YES     | UNIQUE  |                   |                |
| currency         | VARCHAR(10)      | YES     |         |                   |                |
| created_at       | TIMESTAMP        | NO      |         |                   |                |
| updated_at       | TIMESTAMP        | NO      |         |                   |                |

※ `currency`は通過情報の場合は`USD`、`JPY`などの国別通貨コード（ISO4217）を用いるものとする。

#### 7. market_pricesテーブル
| カラム名              | データ型         | NOT NULL | キー            | 初期値             | AUTO INCREMENT |
| --------------------- | ---------------- | -------- | --------------- | ----------------- | -------------- |
| id                    | BIGINT UNSIGNED  | YES      | PRIMARY         |                   | YES            |
| investment_product_id | BIGINT UNSIGNED  | YES      | FOREIGN, UNIQUE |                   |                |
| price                 | DECIMAL(16, 2)   | YES      |                 |                   |                |
| record_date           | DATE             | YES      | UNIQUE, INDEX   |                   |                |
| created_at            | TIMESTAMP        | NO       |                 |                   |                |
| updated_at            | TIMESTAMP        | NO       |                 |                   |                |

※ 月初終値を登録するものとする

※ 一意制約について  
`investment_product_id`と`record_date`の複合キーとする

※ 外部キー制約について
1. `investment_product_id`は`investment_products.id`を参照する外部キー
2. 使用されている`investment_product_id`がある場合、`investment_products`テーブルの該当idの削除・更新は許可しない  
（`NO ACTION`相当。MySQLのデフォルト設定とする）

#### 8. exchange_ratesテーブル
| カラム名              | データ型         | NOT NULL | キー            | 初期値             | AUTO INCREMENT |
| --------------------- | ---------------- | -------- | --------------- | ----------------- | -------------- |
| id                    | BIGINT UNSIGNED  | YES      | PRIMARY         |                   | YES            |
| base_currency         | VARCHAR(3）      | YES      | UNIQUE          |                   |                |
| quote_currency        | VARCHAR(3)       | YES      | UNIQUE          |                   |                |
| rate                  | DECIMAL(16, 2)   | YES      |                 |                   |                |
| record_date           | DATE             | YES      | UNIQUE, INDEX   |                   |                |
| created_at            | TIMESTAMP        | NO       |                 |                   |                |
| updated_at            | TIMESTAMP        | NO       |                 |                   |                |

※ `base_currency`と`quote_currency`は国別通貨コード（ISO4217）に基き格納する。

※ 一意制約について
`base_currency`、`quote_currency`、`record_date`の複合キーとする

## 3. システム設計
AWSインフラ設計について以下の構成を想定  
- フロント部分はCloudFrontによる実装で検討
- バックエンドはEC2サーバを1台or2台設置予定
- EC2サーバの手前にALBを配置予定
- DB部分はRDSを1台導入（コスト面から2台は厳しい）
- ACMを用いてHTTPS化

## 4. API設計
全体のAPI設計は以下の通り。

### ログイン認証
| 項目 | URLパス | HTTPメソッド | 概要 |
| ---- | ---- | ----- | ---- |
| [ログイン](#ログイン) | /api/login | POST | ログイン認証を行う |
| [ログアウト](#ログアウト) | /api/logout | POST | ログアウトを行う |

### アカウント関連
| 項目 | URLパス | HTTPメソッド | 概要 |
| ---- | ---- | ----- | ---- |
| [ユーザ登録](#ユーザ登録) | /api/users  | POST | 新規でユーザ登録を行う
| [ユーザ情報取得](#ユーザ情報取得) | /api/me | GET  | 現在ログインをしているユーザの情報を取得する |
| [ユーザ情報変更](#ユーザ情報変更) | /api/me | PATCH  | ログインユーザの名前とメールアドレスを変更する |
| [パスワード変更](#パスワード変更) | /api/me/password | PUT | ログインユーザのパスワードを変更する |
| [ユーザ退会](#ユーザ退会) | /api/me | DELETE | ユーザの退会（アカウント情報の削除）を行う |
| [学習状況一括取得](#学習状況一括取得) | /api/me/learning-progress/curriculums | GET | ログインユーザの学習の進捗状況を一括で取得する |
| [学習状況一括編集](#学習状況一括編集) | /api/me/learning-progress/curriculums | PUT | ログインユーザの学習進捗の編集を一括で行う |
| [学習状況部分取得](#学習状況部分取得) | /api/me/learning-progress/curriculums/{id} | GET | ログインユーザの特定のカリキュラムの進捗状況を取得する |
| [学習状況部分編集](#学習状況部分編集) | /api/me/learning-progress/curriculums/{id} | PATCH | ログインユーザの特定のカリキュラムの進捗状況を編集する |

### 家計簿
| 項目 | URLパス | HTTPメソッド | 概要 |
| ---- | ---- | ----- | ---- |
| [家計簿一覧取得](#家計簿一覧取得) | /api/household/transactions | GET | 指定した月のログインユーザの家計簿データを一覧で取得する |
| [収支明細の登録](#収支明細の登録) | /api/household/transactions | POST | 家計簿の記録を新規で登録する |
| [収支明細の取得](#収支明細の取得) | /api/household/transactions/{id} | GET | 指定の収支明細データを取得する |
| [収支明細の編集](#収支明細の編集) | /api/household/transactions/{id} | PUT | 指定の収支明細データを編集する |
| [収支明細の削除](#収支明細の削除) | /api/household/transactions/{id} | DELETE | 指定の収支明細データを削除する |
| [家計簿支出・収入カテゴリ一覧取得](#家計簿支出収入カテゴリ一覧取得) | /api/household/categories?type=expense\|income | GET | DBに登録されている家計簿の支出・収入カテゴリを取得する |

### シミュレーション
| 項目 | URLパス | HTTPメソッド | 概要 |
| ---- | ---- | ----- | ---- |
| [選択可能な情報の取得](#選択可能な情報の取得) | /api/investment/products | GET | 積立シミュレーション（過去実績）で選択できる指数・株価と期間を返す |
| [積立シミュレーション（過去実績）](#積立シミュレーション過去実績) | /api/investment/products/{id}/past-simulations | POST | 暴落込みの値動きを過去の株価データをもと把握する |

### エラーレスポンス
| ステータスコード | 説明 |
| ---- | ---- |
| [400（Bad Request）](#400bad-request) | 不正なリクエスト |
| [401（Unauthorized）](#401unauthorized) | 認証エラー |
| [403（Forbidden）](#403forbidden) | 認可エラー |
| [404（Not Found）](#404not-found) | 存在しないページへのアクセス |
| [405（Method Not Allowed）](#405method-not-allowed) | 意図しないHTTPメソッドでのアクセス |
| [422（Unprocessable Content）](#422unprocessable-content) | バリデーションエラー |
| [429（Too Many Requests）](#429too-many-requests) | レートリミット（一定時間内のリクエスト回数制限） |

### ※ API設計詳細
#### ログイン
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/login |
| HTTPメソッド | POST |
| 概要 | リクエストJSONから認証を行う | 

当初は`JWT`によるトークン認証を考えたが、Laravel公式として`Sanctum`を推奨していること（セッション/トーク認証両対応、`CSRF`対策なども比較的容易）もあり最終的には`Sanctum`によるセッション認証を採用。  
今回はWebアプリケーション向けAPIであるが、今後需要がある場合にはトークン認証方法も実装する。

リクエスト例
```JSON
{
  "email": "testuser@example.com",
  "password": "your_password"
}
```

レスポンス例（200 OK）
```JSON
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

#### ログアウト
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/logout |
| HTTPメソッド | POST |
| 概要 | ログアウト処理を行う |

レスポンス例（200 OK）
```JSON
{
  "message": "Logged out successfully."
}
```

※ 未ログイン状態でログアウトのリクエストを受けた場合も上記の成功レスポンスを返すものとする。  
（処理後にログアウト状態にするというこの処理の目的は達成されているため）

#### ユーザ登録
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/users |
| HTTPメソッド | POST |
| 概要 | ユーザの新規登録を行う | 

リクエスト例
```JSON
{
  "name": "testuser",
  "email": "testuser@example.com",
  "password": "password123",
  "passwordConfirmation": "password123"
}
```

レスポンス例（201 Created）
```JSON
{
  "message": "User registered successfully.",
  "data": {
    "id": 1,
    "name": "testuser",
    "email": "testuser@example.com"
  }
}
```

#### ユーザ情報取得
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/me |
| HTTPメソッド | GET |
| 概要 | 現在ログイン中のユーザ情報を取得する | 

レスポンス例（200 OK）
```JSON
{
  "data": {
    "id": 1,
    "name": "テストユーザ",
    "email": "testuser@mail.com"
  }
}
```

#### ユーザ情報変更
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/me |
| HTTPメソッド | PATCH |
| 概要 | ユーザ情報（ユーザ名とメールアドレス）の更新を行う | 

リクエスト例
```JSON
{
  "name": "新しいユーザ名",
  "email": "newuser@mail.com",
  "password": "password"
}
```

レスポンス例（200 OK）
```JSON
{
  "message": "User personal info updated successfully",
  "data": {
    "id": 1,
    "name": "新しいユーザ名",
    "email": "newuser@mail.com"
  }
}
```

#### パスワード変更
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/me/password |
| HTTPメソッド | PUT |
| 概要 | 現在のパスワード確認と新パスワードの設定を行う | 

リクエスト例：
```JSON
{
  "current_password": "oldPassword123",
  "password": "newPassword456",
  "password_confirmation": "newPassword456"
}
```

レスポンス例（200 OK）：
```JSON
{
  "message": "Password updated successfully."
}
```

#### ユーザ退会
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/me |
| HTTPメソッド | DELETE |
| 概要 | ユーザの退会（アカウント情報の削除）処理を行う |

> [!NOTE]
> ユーザ退会時にはパスワード入力を必須とする。

リクエスト例：
```JSON
{
  "password": "password123"
}
```

※ 処理に成功した場合はステータスコード`204 No Content`を返す

#### 学習状況一括取得
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/me/learning-progress/curriculums |
| HTTPメソッド | GET |
| 概要 | 学習ステータスを取得する | 

レスポンス例（200 OK）：
```JSON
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

#### 学習状況一括編集
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/me/learning-progress/curriculums |
| HTTPメソッド | PUT |
| 概要 | 学習ステータスの編集を一括で行う | 

リクエスト例：  
```JSON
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
> `status`へは`not_started`（未着手）、`completed`（完了）の2つを設定する。他のパラメータを格納した場合はエラーとして扱う。

レスポンス例：（200 OK）
```JSON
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
      "status": "completed"
    }
  ]
}
```

#### 学習状況部分取得
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/me/learning-progress/curriculums/{id} |
| HTTPメソッド | GET |
| 概要 | 特定カリキュラムの学習ステータスを取得する | 

レスポンス例：（200 OK）
```JSON
{
  "data": {
    "id": 3,
    "title": "投資シミュレーション",
    "status": "completed"
  }
}
```

#### 学習状況部分編集
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/me/learning-progress/curriculums/{id} |
| HTTPメソッド | PATCH |
| 概要 | 特定カリキュラムの学習ステータスの編集を行う | 

リクエスト例：  
```JSON
{
  "status": "completed"
}
```

> [!WARNING]
> `status`へは`not_started`（未着手）、`completed`（完了）の2つを設定する。他のパラメータを格納した場合はエラーとして扱う。

レスポンス例：（200 OK）
```JSON
{
  "message": "Learning status updated successfully.",
  "data": {
    "id": 3,
    "title": "投資シミュレーション",
    "status": "completed"
  }
}
```

#### 家計簿一覧取得
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/household/transactions |
| HTTPメソッド | GET |
| 概要 | 指定した月の家計簿データを取得する | 

リクエスト：  
以下のようにクエリパラメータをつけて取得する年月を指定する。  
2026年9月データを取得の場合 → `/api/household/transactions?month=2026-09`    
※ クエリパラメータを省略した場合はアクセス時の月データを取得する

レスポンス例（200 OK）
```JSON
{
  "data": {
    "period": {
      "year": 2026,
      "month": 10
    },
    "summary": {
      "income": 180000,
      "expense": 126600,
      "balance": 53400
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
        "type": "expense",
        "categories": {
          "id": 14,
          "name": "給料",
          "icon": "briefcase"
        },
        "memo": "駅前の居酒屋",
        "amount": 200000
      }
    ]
  }
}
```

#### 収支明細の登録
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/household/transactions |
| HTTPメソッド | POST |
| 概要 | 収支明細の登録を行う | 

リクエスト例
```JSON
{
  "date": "2026-10-25",
  "categoryId": 1,
  "memo": "スーパーで買い物",
  "amount": 3500
}
```

レスポンス例（201 Created）
```JSON
{
  "message": "Household entry created successfully."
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

#### 収支明細の取得
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/household/transactions/{id} |
| HTTPメソッド | GET |
| 概要 | 指定した収支明細データを取得する | 

レスポンス例（200 OK）
```JSON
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

#### 収支明細の編集
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/household/transactions/{id} |
| HTTPメソッド | PUT |
| 概要 | 指定した収支明細データの編集を行う | 

リクエスト例
```JSON
{
  "date": "2026-10-24",
  "categoryId": 1,
  "memo": "イオンモール幕張",
  "amount": 6000
}
```

レスポンス例（200 OK）
```JSON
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

#### 収支明細の削除
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/household/transactions/{id} |
| HTTPメソッド | DELETE |
| 概要 | 指定した収支明細データの削除を行う | 

※ 削除に成功した場合は`204 No Content`を返す

#### 家計簿支出・収入カテゴリ一覧取得
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/household/categories?type=expense\|income |
| HTTPメソッド | GET |
| 概要 | DBに登録されている家計簿の支出・収入カテゴリを取得する（家計簿登録画面のカテゴリ欄で使用する） | 

`expense`レスポンス例（200 OK） 
```JSON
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

`income`レスポンス例（200 OK）
```JSON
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

#### 選択可能な情報の取得
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/investment/products |
| HTTPメソッド | GET |
| 概要 | 積立シミュレーションで選択できる指数・株価と期間を返す |

レスポンス例（200 OK）：
```JSON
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

#### 積立シミュレーション（過去実績）
| 項目 | 内容 |
| ---- | ---- |
| URLパス | /api/investment/products/{id}/past-simulations |
| HTTPメソッド | POST |
| 概要 | 過去の指定した期間と積立投資額を入力すると、毎月の価額の変動と最終的な運用結果を取得する |

> [!NOTE]
> `{id}`の部分は、積立シミュレーションで選択できる指数・株価の`id`が入る。  
> 先述の`/api/investment/products`にて得られるid情報を格納する

※ リクエストの内容がやや長めなのでHTTPメソッドは`GET`ではなく`POST`を今回は使用。  
またリクエスト内容に日本語が入るとクエリパラメータでエンコードが必要になりURLが分かりにくくなるのでそれを避ける目的もある。

リクエスト例
```JSON
{
  "startMonth": "2010-01",
  "endMonth": "2010-02",
  "monthlyAmount": 50000,
  "currency": "JPY"
}
```

レスポンス例（200 OK）
```JSON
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

### エラー時のレスポンス

#### 400（Bad Request）
不正なリクエスト（JSON形式の文法的な間違い、必須ヘッダーの欠落など）を受け取った際に返す。  
ステータスコードとエラーメッセージを返す。

```JSON
{
  "message": "Invalid request."
}
```

#### 401（Unauthorized）
ログイン処理に対して失敗した際に返す。  
ステータスコードとエラーメッセージを返す。

```JSON
{
  "message": "Authentication required."
}
```

#### 403（Forbidden）
許可されたユーザ以外のユーザがリソースに対してアクセスを行った際に返す。  
ステータスコードとエラーメッセージを返す。

```JSON
{
  "message": "You do not have permission to perform this action."
}
```

#### 404（Not founded）
存在しないページにアクセスした場合に返す。  
ステータスコードとエラーメッセージを返す。

```JSON
{
  "message": "The requested resource was not found."
}
```

#### 422（Unprocessable Content）
入力値が指定した形と異なっていた場合に返す（バリデーションエラー）。  
ステータスコードとエラーメッセージ、バリデーションエラーの内容（日本語）を返す。

```JSON
{
  "message": "The provided data is invalid.",
  "errors": {
    "password": "パスワードは8文字以上で設定してください"
}
```

#### 429（Too Many Requests）
一定時間内にしきい値を超えるアクセスを受けた際に返す。  
ステータスコードとエラーメッセージを返す。

```JSON
{
  "message": "Too many requests. Please try again later."
}
```

## 5. UI・UX設計

[Figma デザイン・プロトタイプ](https://www.figma.com/design/Zyym1C7jcZUdOiFpux4ScC/NISA%E3%82%A2%E3%83%97%E3%83%AA?node-id=125-102&p=f&t=PygrWcRUcTqWdabz-0)

※ デザインの参考になりそうなサイト  
[keeps](https://keeps.homes/)  
[BelleClub](https://www.belleclub.jp/)  
[pal-system](https://www.pal-system.co.jp/koeteku/okome/)  
[ソコスト](https://soco-st.com/category/money) 
[unDraw](https://undraw.co/illustrations)

## 6. その他
### 積立シミュレーション（過去実績）について
積立投資の仕組みについて少し学習が必要。具体的には以下の内容で調査が必要。

- 総資産の算出方法について
指定した年月間で毎月積立を行った場合の、最終的な資産額の算出の仕方  
→ ここは毎月の購入口数を計算、積立終了日の保有口数と価格をかければOK

- 為替込みのシミュレーションについて
為替相場も考慮したときどのような演算が必要になるかを調べる。  
→ 当時の為替レートからドルに変換したのち口数を算出すればOK

- 複利について
NISAでは配当金は受け取ることはできず、再投資される形で運用がなされる。この処理の演算方法を調べる。  
→ S&P500（Total Return）という配当再投資込み指数がある。こちらを使用すれば特別な演算は不要なよう。  
[yahoo finance S&P500（Total Return）](https://finance.yahoo.com/quote/%5ESP500TR/?guccounter=1&guce_referrer=aHR0cHM6Ly93d3cuZ29vZ2xlLmNvbS8&guce_referrer_sig=AQAAAB2RRD5xKrm5wDC1MGdsMI5UBxy1tBw1SGzFacAaooVYQM_L5zj7SaYBRRSmc09d7P3TQwjdP_8nG3faoC4cx4c19lgGTKIHZIBPfHA9p4mWCYyp9hFr-zeKXZduE7fdVV0vrgOaDLs7N3RjJQoAcX3YR6k2W4A2PXrjPaLO9-5r)

※ 為替換算は[Frankfurter API](https://frankfurter.dev/ja/?utm_source=chatgpt.com)を使用する  
