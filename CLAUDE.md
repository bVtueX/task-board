# CLAUDE.md

このファイルは、このリポジトリで作業する Claude Code 向けの指示です。

## プロジェクト概要

- プロジェクト名: task-board(タスクボード)
- 内容: タスクの追加、完了・未完了の切り替え、削除ができるタスクボード。完了済みはグレーで表示します。
- データはブラウザの localStorage(キー: `task-board.tasks`)に保存します。
- 構成: `src/App.jsx`(画面と処理)、`src/index.css`(スタイル)、`src/App.test.jsx`(テスト)、`src/main.jsx`(起点)

## 技術スタック

| 分類 | 使用技術 |
|---|---|
| 言語 | JavaScript(JSX、ES Modules)。TypeScript は未使用 |
| UI | React 18(関数コンポーネントとフック) |
| 状態管理 | `useState` / `useEffect`(外部ライブラリなし) |
| ビルド | Vite 5 |
| スタイル | 素の CSS(`src/index.css`) |
| データ保存 | localStorage |
| テスト | Vitest 2 + Testing Library + jsdom |
| パッケージ管理 | npm |
| デプロイ | GitHub Actions(Node.js 22)+ GitHub Pages |

## コンポーネントの命名規約

| 対象 | 規約 | 例 |
|---|---|---|
| コンポーネント名 | PascalCase | `App` |
| コンポーネントのファイル | コンポーネント名と同じ名前の `.jsx`。1ファイルに1コンポーネントを `export default` する | `App.jsx` |
| テストファイル | 対象と同じ名前に `.test.jsx` を付けて、同じフォルダに置く | `App.test.jsx` |
| 状態と更新関数 | camelCase。更新関数は `set` + 状態名 | `tasks` / `setTasks` |
| 操作の関数 | 動詞 + 対象 | `addTask`、`toggleTask`、`deleteTask` |
| 読み込み・判定の関数 | `load` / `is` で始める | `loadTasks`、`isTask` |
| 定数 | UPPER_SNAKE_CASE | `STORAGE_KEY` |
| CSS クラス | kebab-case | `add-form`、`task-list` |

## コマンド

- `npm install`: セットアップ
- `npm run dev`: 開発サーバーの起動
- `npm test`: テスト
- `npm run build`: 本番用ビルド

Lint は未設定です。

## 公開(GitHub Pages)

- `main` にプッシュすると、`.github/workflows/deploy.yml` がテストとビルドをして公開します。プッシュした内容はそのまま公開されます。
- ビルド時のパスは `vite.config.js` の `base` で指定しています。リポジトリ名を変えたら合わせて変更してください。

## デプロイ先

https://bvtuex.github.io/task-board/

## 会話とドキュメント

- ユーザーへの返答、ドキュメント、コミットメッセージは日本語で書いてください。

## Git 運用ルール

**コードを変更するたびに、コミットして GitHub にプッシュしてください。** このプッシュは毎回の確認なしで実行してかまいません。

### 手順

1. テストや Lint がある場合は実行し、失敗していないことを確認する。
2. `git status` と `git diff` で変更内容を確認する。
3. 今回の変更に関係するファイルだけを `git add` する。
4. 変更内容がわかる日本語のメッセージでコミットする。
5. 現在のブランチを `git push` する(upstream が未設定なら `git push -u origin <ブランチ名>`)。
6. プッシュできたことを確認して報告する。

### 単位

- 1回の依頼や1つのまとまった修正を、1コミットの単位にします。ファイルを保存するたびではありません。
- ドキュメントや設定ファイルの変更も、同じようにプッシュします。

### 禁止事項

- `git push --force` などの履歴の書き換えは、ユーザーの明示的な指示がない限り行わない。
- `.env`、APIキー、パスワードなどの秘密情報はコミットしない。必要に応じて `.gitignore` に追加する。
- テストが失敗している状態ではプッシュせず、状況を報告する。

### プッシュできない場合

リポジトリやリモート(`origin`)が未設定のとき、認証エラーやコンフリクトが起きたときは、無理に解決せず、状況を報告して指示を仰いでください。GitHub リポジトリの新規作成や公開範囲の決定は、ユーザーに確認してから行います。
