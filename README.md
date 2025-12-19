# express-task-app

Express + MySQL + EJSを使用したタスク管理アプリケーション

## セットアップ手順

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

以下の環境変数を設定してください（Docker Composeを使用する場合は自動的に設定されます）：

```
DATABASE_HOST=db
DATABASE_USER=exgen_user
DATABASE_PASSWORD=exgen_pass
DATABASE_NAME=exgen_app
NODE_ENV=development
```

### 3. Docker Composeを使用した起動

```bash
docker compose up -d --build
```

アプリケーションは `http://localhost:3000` でアクセスできます。

### 4. ローカル環境での起動

データベースが別途起動している場合：

```bash
npm start
```

## 機能

- タスクの一覧表示（GET /）
- タスクの追加（POST /add）
- タスクの削除（POST /delete/:id）

## データベース

`tasks`テーブル：
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `task` (VARCHAR(255)) - タスク内容
- `created_at` (TIMESTAMP) - 作成日時

## トラブルシューティング

画面の更新がうまくいかない場合は、Docker環境を再起動してください：

```bash
docker compose down
docker compose up -d --build
```
