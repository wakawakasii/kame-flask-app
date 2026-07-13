# 亀BTI診断

Next.js 15 (App Router) で構築された、24問4軸16タイプの診断アプリ。Vercelにワンクリックでデプロイできる。

## ローカル開発

```bash
npm install
npm run dev
```

http://localhost:3000 を開く。

## プロダクションビルド

```bash
npm run build
npm start
```

## Vercelへのデプロイ

### 方法A: Vercel Dashboard（推奨・GUI）

1. https://vercel.com にログイン（GitHubアカウントで可）
2. **Add New → Project** をクリック
3. `wakawakasii/kame-flask-app` を Import
4. **Branch** を `claude/nextjs-vercel-setup-mB5ht` に設定（またはこのブランチを `main` にマージしてから）
5. Framework Preset は **Next.js** が自動検出される。設定はそのままで **Deploy**
6. 数分でビルドが完了し、`https://<project-name>.vercel.app` で公開される

環境変数もビルドコマンドも不要。

### 方法B: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel            # プレビュー環境にデプロイ
vercel --prod     # 本番環境にデプロイ
```

## GitHub push 手順

このプロジェクトはブランチ `claude/nextjs-vercel-setup-mB5ht` にpush済み。以降の更新は以下:

```bash
git add .
git commit -m "変更内容"
git push -u origin claude/nextjs-vercel-setup-mB5ht
```

Vercel と GitHub を連携している場合、push するたびに自動デプロイされる（プレビュー or 本番）。

## ファイル構成

```
├── app/
│   ├── layout.js              # ルートレイアウト（<html>/<body> と metadata）
│   ├── page.js                # ルートページ（コンポーネントをマウント）
│   └── KameUranaiFinal.js     # 診断コンポーネント本体（"use client"）
├── package.json
├── next.config.mjs
├── jsconfig.json
└── .gitignore
```

コンポーネントは `useState` を使うクライアントコンポーネントのため `"use client"` を先頭に付けている。
