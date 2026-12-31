---
name: session-coordination
description: "非推奨。ユーザーが session-coordination または GPAC の使用を明示した場合に限り使用します。"
---

# セッション間連携 (GPAC)

> 2027年1月1日から非推奨です。2027年4月1日以降、告知公開から90日以上経過した最初のリリースで削除予定です。一般的な委譲依頼では起動・提案しません。[移行手順](../../README.md#gpac-deprecation)

## 概要
大規模なタスクを独立したサブセッションに切り出し、コンテキストをクリーンに保ちながら並行作業を進めるための連携プロトコルです。

### 核心原則
1.  **Single Source of Truth (SSOT)**: サブセッションのデータは `~/.agents/sub-sessions/` に集約されます。
2.  **Handoff (引き渡し) プロトコル**: エージェントはワークスペース内で「下書き」を仕上げ、`gpac_sub` コマンドがそれを検証してグローバル領域へ原子的に移動（配置）させます。
3.  **抽象化された閲覧**: グローバル領域の内容は `show-task` / `show-report` コマンドを介して安全に確認します。

## クイックリファレンス

| コマンド | 用途 |
| :--- | :--- |
| `node [extension-path]/scripts/gpac_sub.mjs new-task [file]` | 新しいタスク下書きを生成 |
| `node [extension-path]/scripts/gpac_sub.mjs spawn <draft>` | 下書きを検証・配置し、セッションを起動 |
| `node [extension-path]/scripts/gpac_sub.mjs show-task <id>` | 指定したタスクのミッションを表示 |
| `node [extension-path]/scripts/gpac_sub.mjs new-report [file]` | 新しい報告書下書きを生成 |
| `node [extension-path]/scripts/gpac_sub.mjs report <draft> --id <id>` | 報告書を提出（Handoff） |
| `node [extension-path]/scripts/gpac_sub.mjs list` | 進行中のセッションを一覧表示 |
| `node [extension-path]/scripts/gpac_sub.mjs import <id>` | 成果を親セッションに統合 |

> **注釈**: `[extension-path]` は、本スキル群がインストールされているディレクトリ（リポジトリルート）を指します。エージェントは実行前に必ず `node [extension-path]/scripts/gpac_sub.mjs` が実行可能な形でこのパスを物理的に特定してください。

## プロセス

### 1. SPAWN (サブセッションの起動)

1.  **下書きの作成**: `node [extension-path]/scripts/gpac_sub.mjs new-task tmp_task.md` を実行して、ワークスペース内に `tmp_task.md` を生成します。
    - **鉄則**: **必ず `read_file` で `task_template.md` を直接読み込み**、すべての必須キー（`parent_task_tag`, `work_dir` 等）が含まれていることを物理的に確認してください。
    - **鉄則**: `title_jp`, `intent`, `mission`, `steps` などの項目を具体的に記述してください。
    - **鉄則**: `task_id`, `parent_project_root`, `parent_branch` は**必ず `PENDING` のまま**にしてください（システムが自動置換します）。
2.  **引き渡し**: `node [extension-path]/scripts/gpac_sub.mjs spawn tmp_task.md` を実行します。バリデーションエラーが出た場合は内容を修正して再試行してください。
    - **YAML の注意点**: `scripts/gpac_sub.mjs` の簡易 YAML パーサーはマルチライン文字列（`|`）のインデントに厳格です。解析エラー（Invalid line）が出る場合は、記述を 1 行にまとめるか、正確な 2 スペースインデントを適用してください。
3.  **チケットの提示**: 成功時に出力される **BOOT** コマンドと **IMPORT** コマンドをユーザーに提示し、作業開始を促します。

### 2. REPORT (成果の確定)

1.  **ミッションの再確認**: `node [extension-path]/scripts/gpac_sub.mjs show-task <id>` で当初の目的を確認します。
2.  **報告書下書きの作成**: `node [extension-path]/scripts/gpac_sub.mjs new-report tmp_report.md` を実行して、`tmp_report.md` を生成します。
    - **鉄則**: **必ず `read_file` で `report_template.md` を読み込み**、フォーマットを遵守してください。
    - **鉄則**: `status` (success/failure/partial), `summary` などを埋めてください。
    - **鉄則**: `task_id` は必ず `PENDING` のままにしてください。
3.  **提出**: `node [extension-path]/scripts/gpac_sub.mjs report tmp_report.md --id <id>` を実行します。成功するとローカルの下書きは自動削除されます。
    - **クリーンアップ確認**: 提出後、ワークスペースに一時ファイルが残っていないことを `ls` で確認してください。

### 3. IMPORT (成果の回収)

親エージェントは `node [extension-path]/scripts/gpac_sub.mjs import <id>` を実行し、成果を現在のセッションに要約・永続化します。不要になったワークツリーの削除も併せて提案してください。

## 起動モードと環境変数
サブセッションの起動は、以下の環境変数で制御します。

- **`GPAC_AGENT_COMMAND`**: サブセッションとして起動するハーネス CLI を **シェルコマンド文字列** で指定します（例: `opencode run`、`codex exec`、`claude -p`）。設定した値がそのまま CLI 部として使われ、末尾にクォート済みプロンプトが付けて `bash -c` 経由で実行されます。
- **`GPAC_LAUNCHER`**: `manual` | `tmux`。未設定時の既定は `manual`（コピー＆ペースト用コマンドを提示）です。
    - `GPAC_AGENT_COMMAND` 未設定で `GPAC_LAUNCHER=tmux` を指定した場合、tmux の起動を試みることなく `manual` モードへフォールバックし、`GPAC_AGENT_COMMAND="<CLI> [args...]" node [extension-path]/scripts/gpac_sub.mjs spawn <draft_file>` の再実行案内を出します。
