# 設計

このセクションでは以下の目次項目について検討を行い、開発アプリの設計を行う。

## 目次
1. [画面遷移図・ワイヤフレーム](#1-画面遷移図ワイヤフレーム)
2. [DB設計・テーブル定義書](#2-db設計テーブル定義書)
    - [論理設計](#論理設計)  
    - [物理設計](#物理設計)  
    - [テーブル定義書](#テーブル定義書)  
3. [インフラ設計](#3-インフラ設計)
4. [API設計](#4-api設計)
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
<img width="544" height="331" alt="image" src="https://github.com/user-attachments/assets/e7f898ca-9c93-4035-a7c9-aafecc7c8dcd" />

### 物理設計
<img width="553" height="329" alt="image" src="https://github.com/user-attachments/assets/6d2b74a7-a867-42d7-9050-32bfcd32fd30" />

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

## 3. インフラ設計
設計についての候補案をまとめたので記載する。  
※ とりあえずは暫定案でのデプロイを目指すが、デプロイしてみて不具合等あれば他案への移行も視野に入れる

### CloudFront + S3（暫定案）
フロント側は`CloudFront`+`S3`、バックエンド側は`ALB`+`EC2`+`RDS`で構成する案。

<img width="600" height="300" alt="image" src="https://github.com/user-attachments/assets/e024de69-f997-42a2-babd-57804bb1b725" />

| メリット | デメリット |
| --- | --- |
| フロント用サーバーを常時稼働させる必要がない | AWSサービスごとの設定が必要 |
| CDNによる高速配信・アクセス増加への対応 | キャッシュ制御・更新が必要 |
| API側の静的ファイル配信負荷を減らせる | CI/CDは別途構築する必要がある |
| OS更新やサーバー保守が不要 | SPAのルーティング対策が必要 |
| フロントとAPIを独立運用できる | S3単体では動的なSSRはできない |

今回はCSR方式でのサイト制作となるので、全体的な費用コストも考慮すると最も適した構成と考えられる。 

※ 後述の`Amplify`を用いればよりインフラ構築が簡単に行えるようであるが、今回のポートフォリオ政策ではAWSの学習も兼ねているのでこちらの案を用いる。  
サービスを本格的にリリースする場合には、運用コストを考慮して`Amplify`案への切り替えも考えられる。

### Amplify
フロント部分は`Amplify`、バックエンド側は`ALB`+`EC2`+`RDS`で構成する案。  

<img width="600" height="300" alt="image" src="https://github.com/user-attachments/assets/1262aca2-68f7-47ea-92a9-3ba3d3776886" />

| メリット | デメリット |
| --- | --- |
| 環境構築が簡単 | インフラの細かな制御に制約がある |
| GitHubとのCI/CD連携が容易 | ビルド時間などにも料金がかかり得る |
| HTTPS・独自ドメインの設定が容易 | Amplify固有の仕組みに依存 |
| ブランチごとの環境を用意しやすい | AWS個別サービスの学習機会が少ない |

インフラ構築・運用を効率的に行いたい場合に向いている。  
今回はインフラ（AWS）の学習という側面もあるので、より自分で手を動かして構築できる暫定案を採用した。

### EC2 + Nginx（バックエンドと共用）
1台のEC2インスタンスでフロント・バックエンド両方の処理を担当させる案（開発環境の構成と同じ）。

<img width="600" height="300" alt="image" src="https://github.com/user-attachments/assets/a2c0d228-ca5e-40eb-bd00-16e5df4512e4" />

| メリット | デメリット |
| --- | --- |
| 既存EC2・ALBを活用できる | 画面配信とAPI処理の負荷が集中 |
| インフラを簡略化できる | EC2障害時に両方停止する |
| 追加インフラ費用を抑えやすい | CDNを追加しない限りエッジ配信がない |
| 同一オリジン化できる | フロントとAPIの独立運用が難しくなる |

フロント・バックエンドをわざわざ`React`×`Laravel`でAPI構成としたメリットが薄くなってしまう＆学習目的ではあるが`CORS`について実装で扱いたかったのでこの案は不採用。 

### EC2 + Nginx（フロント専用）
フロント用にもう一台専用のサーバを用意する案。

<img width="600" height="300" alt="image" src="https://github.com/user-attachments/assets/5c7dcc22-5c96-49a8-b6dc-399a6c1bb172" />

| メリット | デメリット |
| --- | --- |
| フロントとAPIを独立運用可能 | EC2の台数・費用が増える |
| 障害・負荷の影響範囲を分離できる | OS・Nginxの保守が必要 |
| サーバー設定の自由度が高い | 静的ファイル配信には過剰になりやすい |
| Node.js等を用いる動的なSSRにも対応できる | |

SEO対策を意識するとこちらの構成の方が適しているが、今回はフロントに関して`React`で制作してしまったためこの構成にするメリットは少ない。  
※ 本格リリースを見据えてSEO対策が必要となった場合には、フロントコードの`Next.js`化とこの構成への切り替え、ということも考えられる。  
費用面を考慮して、ポートフォリオの段階ではここまでは実施しない予定。

## 4. API設計
※ 文量が長いため、[API仕様書](./4_api.md)へ分割。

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
