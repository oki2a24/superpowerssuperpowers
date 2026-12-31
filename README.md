# SuperpowersSuperpowers 🚀

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-v20+-green.svg)](https://nodejs.org/)

**生成AIコーディングハーネスのための高精度インテリジェンス & スキル拡張**

`SuperpowersSuperpowers` は、生成AIコーディングハーネス（例: opencode、Codex、Antigravity CLI (agy)、Pi Coding Agent、Gemini CLI）に「高度な思考プロセス」と「自律的な自己進化」を統合する、プロフェッショナル仕様のスキルライブラリです。
特定のハーネスには依存せず、プラットフォーム適応レイヤー（`using-superpowers` のツール対応ドキュメント群）を通じて、各ハーネスのネイティブ機能に読み替えて動作します。
業界標準のエンジニアリング規律（移植軸）と、長期的な経験を資産化する独自知能（知能軸）を融合させることで、単なるツールを超えた「成長し続けるエンジニアリング・パートナー」を定義します。

> [!NOTE]
> **由来と変遷**: 本プロジェクトは `obra/superpowers` を Gemini CLI に移植したことが始まりで、その後 Antigravity CLI (agy) への対応を経て、現在は複数のハーネスで利用される汎用スキル群として整備されています。歴史的経緯の詳細は [`docs/superpowers_ports.md`](docs/superpowers_ports.md) 冒頭の「歴史的経緯」を参照してください。

---

## 🏛 二軸のインテリジェンス・アーキテクチャ (Dual-Axis Architecture)

本プロジェクトは、互いに相乗効果を生み出す 2 つの柱によって構成されています。

### 1. Inherited Foundations: 信頼の基盤
[obra/superpowers](https://github.com/obra/superpowers) の優れた設計思想を各生成AIハーネスへ忠実に移植。
*   **規律の物理的強制**: TDD（テスト駆動開発）、体系的なデバッグ、および構造化された実装計画。
*   **安全な実行環境**: Git Worktrees による環境隔離と、サブエージェントへの確実な任務委譲。
*   **信頼性**: すべての移植スキルは対応ランタイムに最適化され、予測可能で高品質な成果を保証します。

### 2. Evolutionary Intelligence: 自律する知能
本プロジェクト独自の、長期的なコンテキスト管理と「英知」の蓄積に特化した知能レイヤー。
*   **知見の蒸留 (Distillation)**: 実戦での学びを「知見の地層 (Observation Strata)」として抽出し、ポータブルな資産へ変換。
*   **継続性 (Continuity)**: 大規模セッションにおける「無損失」なコンテキスト引き継ぎ（Handoff）。

---

## 🚀 クイックスタート (Quick Start)

インストールから最初のスキル起動まで、わずか 3 ステップです。

### 1. インストール

#### Antigravity CLI (agy) の場合
```bash
agy plugin install https://github.com/oki2a24/superpowerssuperpowers
```

#### Pi Coding Agent の場合
```bash
pi install git:https://github.com/oki2a24/superpowerssuperpowers
```

#### opencode の場合
opencode v2 では、Git パッケージのプラグインを CLI の `opencode plugin add` でグローバルにインストールできます:
```bash
opencode plugin add git+https://github.com/oki2a24/superpowerssuperpowers.git
```
プロジェクトにのみ導入したい場合は、プロジェクトの `opencode.json(c)` の `plugins` 配列（v1 までは `plugin`。v2 で `plugins` に改名）に本リポジトリの git URL を追加してください。追加後、opencode を再起動してください。プラグインは `skills/` の全スキルを自動登録し、セッション開始時に `using-superpowers` のブートストラップを注入します：
```json
{
   "plugins": ["superpowerssuperpowers@git+https://github.com/oki2a24/superpowerssuperpowers.git"]
}
```
特定のタグやブランチに固定したい場合は、URL の末尾に `#<tag>` または `#<branch>` を付けます。完全なコミットハッシュで指定した場合はそのリビジョンにピン留めされ、自動更新チェックの対象から外れます。

#### Codex の場合
OpenAI 公式の Codex plugin marketplace 方式で導入します。marketplace の登録は初回のみ行い、その後 plugin をインストールします。
```bash
codex plugin marketplace add oki2a24/superpowerssuperpowers --ref main
codex plugin add superpowerssuperpowers@superpowerssuperpowers
```

#### Hermes Agent の場合
Hermes Agent のネイティブプラグイン機能でインストールします。Git URL またはリポジトリ短縮名で指定可能です。
```bash
# インストール（プロンプトで有効化を確認）
hermes plugins install https://github.com/oki2a24/superpowerssuperpowers

# または短縮名で（カタログ未登録のため、Git URL と同等）
hermes plugins install oki2a24/superpowerssuperpowers

# インストールと同時に有効化（依存関係の同意プロンプトは別途表示）
hermes plugins install oki2a24/superpowerssuperpowers --enable

# インストールのみ（有効化せず、プロンプトなし）
hermes plugins install oki2a24/superpowerssuperpowers --no-enable

# 特定のコミットにピン留め（完全な 40 文字 SHA が必要）
hermes plugins install oki2a24/superpowerssuperpowers --ref 0123456789abcdef0123456789abcdef01234567
```

インストール後、プラグインが有効化されていない場合は：
```bash
hermes plugins enable superpowerssuperpowers
```

> [!NOTE]
> Hermes Agent はプロジェクトローカルプラグイン (`./.hermes-plugin/`) をゲートウェイ経由では読み込みません。`hermes plugins install` でユーザープラグイン (`~/.hermes/plugins/`) としてインストールし、`hermes plugins enable` で有効化する必要があります。

---

### 2. アップデート (Update)

#### Antigravity CLI (agy) の場合
```bash
agy plugin update superpowerssuperpowers
```

#### Pi Coding Agent の場合
```bash
pi update git:https://github.com/oki2a24/superpowerssuperpowers
# または全てのパッケージを一括更新
pi update --all
```

#### Codex の場合
marketplace の定義を最新化し、plugin を再インストールします。
```bash
codex plugin marketplace upgrade superpowerssuperpowers
codex plugin remove superpowerssuperpowers@superpowerssuperpowers
codex plugin add superpowerssuperpowers@superpowerssuperpowers
```

#### opencode の場合
opencode v2 にはプラグイン更新コマンドがあります:
```bash
opencode plugin list    # 導入済みプラグインとターゲット名の確認
opencode plugin check   # 更新の有無を確認（更新はしない）
opencode plugin update  # 更新対象をすべて更新
```
特定のパッケージのみ更新する場合は、`opencode plugin update <target>` のようにターゲットを指定します。

v2 のサーバーは起動時に、ピン留めされていない npm・Git プラグインの更新を自動チェックします（インストール済みパッケージを自動で差し替えることはありません）。タグやコミットハッシュで固定した場合は指定したバージョンを使い続けます。固定を変更するときは `opencode.json(c)` の `plugins` エントリを編集するか、変更後の指定で `opencode plugin add` し直してください。

#### Hermes Agent の場合
```bash
# プラグインの更新（最新に変更）
hermes plugins update superpowerssuperpowers

# 全プラグインの更新一覧を表示（プロンプト）
hermes plugins update

# 全プラグインの更新を実行（プロンプトなし、cron 等で使用）
hermes plugins update --yes

# プラグインのアンインストール
hermes plugins remove superpowerssuperpowers

# または rm / uninstall エイリアス
hermes plugins rm superpowerssuperpowers
hermes plugins uninstall superpowerssuperpowers

# 無効化（アンインストールせず、有効化を解除）
hermes plugins disable superpowerssuperpowers
```

> [!TIP]
> `hermes update` でもプラグイン更新をチェックできます（デフォルト 24 時間ごと）。詳細は `hermes plugins check-updates` を参照してください。

---

### 3. アンインストール (Uninstall)

#### Antigravity CLI (agy) の場合
```bash
agy plugin uninstall superpowerssuperpowers
```

#### Pi Coding Agent の場合
```bash
pi remove git:https://github.com/oki2a24/superpowerssuperpowers
```

#### opencode の場合
opencode v2 にはプラグイン削除コマンドがあります（グローバルに管理されたパッケージプラグインが対象）:
```bash
opencode plugin remove git+https://github.com/oki2a24/superpowerssuperpowers.git
```
ターゲット名がわからない場合は、先に `opencode plugin list` で確認できます。

プロジェクトの `opencode.json(c)` の `plugins` 配列に手動で追記した場合は、そのエントリを削除して再起動してください:

```json
{
    "plugins": []
}
```

なお `opencode uninstall` は opencode 本体のアンインストールコマンドのため、本プラグインの削除には使用しないでください。

#### Codex の場合
```bash
codex plugin remove superpowerssuperpowers@superpowerssuperpowers
```

marketplace の登録も削除する場合：
```bash
codex plugin marketplace remove superpowerssuperpowers
```

#### Hermes Agent の場合
```bash
# プラグインのアンインストール
hermes plugins remove superpowerssuperpowers

# または rm / uninstall エイリアス
hermes plugins rm superpowerssuperpowers
hermes plugins uninstall superpowerssuperpowers
```

アンインストールは `~/.hermes/plugins/<name>/` 内のファイルと、プラグイン設定を伴います。必要に応じて `~/.hermes/` 配下の関連設定も確認してください。

---

### 4. スキルの確認
インストール後、エージェントにこう問いかけてください：
> 「導入された superpowers スキルのリストを見せて」

### 5. 最初のスキル起動
長期的なタスクを開始する前に、進捗を管理するスキルを起動するのがおすすめです：
> 「`roadmap-management` スキルを起動して、今回の作業の計画を立てて」

---

## 🛠 エンジニアリング・ファンデーション (Development Catalog)

本セクションのスキルは、AI エージェントの自律開発における先駆的プロジェクトである [**obra/superpowers**](https://github.com/obra/superpowers) の卓越した設計思想に基づき、各生成AIハーネスへ移植されたものです。オリジナルの厳格な規律を継承し、予測可能で堅牢な開発プロセスを提供します。

> [!IMPORTANT]  
> **Respect for Original**: 以下のスキルは `Ported` (移植済み) であり、オリジナルのワークフローと規律を尊重しつつ、対応環境のランタイムに最適化されています。
> Upstream `6efe32c` (2026-04) 準拠。最新の規律が物理的に反映されています。

| スキル名 | ステータス | 目的 (Intent) | プロンプト例 |
| :--- | :---: | :--- | :--- |
| **`using-superpowers`** | `Ported` | **[規律の核]** 作業に最適なスキルの自発的提案と起動を強制。 | 「この作業に適切なスキルはある？」 |
| **`brainstorming`** | `Ported` | **[HARD-GATE]** 構築前に設計の合意を物理的に得ること。曖昧さを排除する設計の守護者。ブラウザ連携による視覚的な提案や、仕様書の自己レビュー機能を搭載。 | 「[アイデア] の構成案を練って」 |
| **`writing-plans`** | `Ported` | 実行可能で検証可能な「一口サイズ」の計画作成。 | 「[設計] に基づく実装計画を書いて」 |
| **`executing-plans`** | `Ported` | 計画のバッチ実行と、ステップごとの確実な検証。 | 「現在の計画をバッチで実行して」 |
| **`systematic-debugging`** | `Ported` | **[鉄則]** 推測を排し、バグの再現と多角的な証拠収集を絶対条件とする体系的デバッグ。 | 「このエラーの根本原因を特定して」 |
| **`subagent-driven-development`** | `Ported` | 3 段階の相互レビューによる、実装品質の極大化。 | 「この機能をサブエージェントに任せて」 |
| **`test-driven-development`** | `Ported` | **[鉄の掟]** 変更前に失敗を物理的に確認し、検証を成功の唯一の証明とする TDD 原則を強制。 | 「TDD スキルで [機能] を実装して」 |
| **`using-git-worktrees`** | `Ported` | 隔離された環境での安全な開発・検証の実施。 | 「この作業用に Git ワークツリーを作成して」 |
| **`verification-before-completion`** | `Ported` | **[鉄則]** 最新の検証証拠なき主張を認めない、完了の最終ゲート。 | 「完了の前に検証を行いたい」 |
| **`finishing-a-development-branch`** | `Ported` | 作業完了後のクリーンアップと、改善点の振り返り。 | 「このブランチの作業を完了させて」 |
| **`requesting-code-review`** | `Ported` | 完了した作業に対し、シニアレビュアーの視点を導入。 | 「この実装をレビューして」 |
| **`receiving-code-review`** | `Ported` | 指摘事項を技術的に検証し、妥当な修正を適用。 | 「レビュー結果を反映させて」 |
| **`writing-skills`** | `Ported` | 独自の規律やワークフローを新たなスキルとして構築。 | 「[目的] のための新しいスキルを作成して」 |
| **`dispatching-parallel-agents`** | `Ported` | 依存関係のない複数のタスクを並列して迅速に遂行。 | 「これらの独立したタスクを並列で実行して」 |

---

## 🧠 インテリジェンス & コンティニュイティ (Evolutionary Intelligence)

本セクションのスキルは、AI CLI 環境における「長期的な開発体験の最適化」と「知見の永続化」のために独自に設計・開発されたものです。AI エージェントが過去の経験から学び、大規模なタスクを効率的に完遂するための知能を提供します。

> [!TIP]  
> **Evolutionary Intelligence**: 以下のスキルは `Original` (独自開発) であり、AI と人間が「共鳴」しながらプロジェクトを成長させるための独自のワークフローを定義します。

| スキル名 | ステータス | 目的 (Intent) | プロンプト例 |
| :--- | :---: | :--- | :--- |
| **`session-handoff`** | `Original` | **[重要]** 肥大化したセッションの「無損失」なコンテキスト引き継ぎ。 | 「セッションをリセットして引き継いで」 |
| **`observation-distiller`** | `Original` | **[最重要]** 経験を「知見の地層」として採取・昇格・ポータブル化する。 | 「今回の学びを知見として蒸留して」 |
| **`roadmap-management`** | `Original` | 長期セッションの「現在地」と「目標」を常に可視化。 | 「現在のロードマップを表示して」 |
| **`session-retrospective`** | `Original` | セッション終了時の体系的な振り返りと、物理的な改善。 | 「セッションを終了して振り返りを行いたい」 |

**非推奨**　[session-coordination（GPAC）の削除予定と移行手順](#gpac-deprecation)

---

## 🛠 メンテナンス & エボリューション (Internal Skills)

本リポジトリの開発・保守専用のメタ・スキルです。これらのスキルは、本リポジトリをローカルにクローンし、直接開発を行う場合にのみ使用されます。

| スキル名 | 役割 (Role) | 備考 |
| :--- | :--- | :--- |
| **`port-superpowers-skill`** | **[統合 & 進化]** 移植元からの新規スキルの導入と、構造的な大規模アップデート。 | 開発者専用。個別スキルの深い進化に使用。 |
| **`sync-upstream-skill`** | **[自律同期]** 移植元と自律的に同期し、全スキルのロジックを一括で最新に維持。 | 開発者専用。**NEW**: 迅速な規律のキャッチアップに使用。 |
| **`update-superpowers-ports-doc`** | **[監査記録]** 移植履歴とコミットハッシュの物理的な整合性を記録。 | 開発者専用。 |

---

## 🔧 開発時の配布バージョンと Git フック

配布マニフェスト `package.json`、`antigravity-extension.json`、`.codex-plugin/plugin.json` の `version` は同じ値に揃えてください。プッシュ前チェックは `scripts/finish_check.mjs` でコア変更時の版更新漏れと3つの版の不一致を検出します。

リポジトリをクローンした後、Git フックを有効にします。

```bash
git config --local core.hooksPath .githooks
```

`git commit` の直前にステージ済みの内容を HEAD と比較します。`skills/`、`observations/`、`scripts/`、`agents/`、ルートの `AGENTS.md` を変更するコミットでは、3ファイルの版番号（例 `1.12.13`）を同じ新しい値に上げ、一緒にステージしてください。更新漏れや版の引き下げがあるとコミットを中止します。`git push` の前にも `origin/main` を基準に検査します。手動で確認する場合は、次のコマンドを使います。

```bash
node scripts/finish_check.mjs --staged
node scripts/finish_check.mjs origin/main
node --test tests/test_finish_check.mjs tests/test_pre_push_hook.mjs
```

---

## 🏛 アーキテクチャ & システム・エフェクト (Architecture & Side Effects)

`SuperpowersSuperpowers` は、ユーザーの環境に「英知の地層」を形成します。以下の図解は、スキル実行時に AI がどのようにコンテキストを合成し、どのディレクトリに影響を与えるかを示しています。

### 1. 知見の地層と優先順位 (The Strata)

AI エージェントは、実行時に以下の 4 つの層を順にスキャンし、最新の知見を動的に合成（上書き）します。右側（L4）に近いほど優先度が高くなります。

```text
[ 低優先 (基盤) ]                                                                                                             [ 高優先 (最新) ]

     L1: Core (Skills)            L2: Extension (Shared)         L3: Personal (Global)               L4: Project (Local)
 [Extension Root]/skills      [Extension Root]/observations    ~/.agents/observations/             ./.agents/observations/
            |                            |                             |                                   |
            +----------------------------+-----------------------------+-----------------------------------+
                                         |
                                         v
                                [ AI Execution Context ]
```

### 2. ファイルシステムへの影響 (Filesystem Side Effects)

本拡張機能は、ユーザーの「英知」を永続化するために以下のディレクトリを使用します。これらはすべてプレーンな Markdown 形式であり、ユーザーの好みに応じてバージョン管理に含めることも可能です。

| パス (Path) | 役割 (Role) | バージョン管理の推奨 |
| :--- | :--- | :--- |
| **`./.agents/observations/`** | **L4: Project Local** | **[任意]** プロジェクト固有の知見やルール。チームで規律を共有したい場合は Git に含め、個人用とする場合は `.gitignore` に追加してください。 |
| **`~/.agents/observations/`** | **L3: Personal Global** | **[通常は不要]** ユーザー個人の好みや、全プロジェクト共通の規律。通常は OS のユーザーディレクトリに保持されます。 |

> [!TIP]  
> **柔軟な運用**:  
> 本拡張機能は、プロジェクトのルートディレクトリを汚すことなく、`.agents/` フォルダ内に設定や知見を集約します。これにより、メインのソースコードの構成を維持したまま、AI エージェントの知能を段階的に強化できます。

> [!NOTE]  
> **旧バージョン（Antigravity 専用時代）からの移行について**:  
> 知見（observations）や GPAC サブセッション（sub-sessions）の保存先は、`~/.antigravity/` から `~/.agents/` へ変更されました。**旧環境のデータは自動移行されません。** 必要に応じて手動で引き継いでください：
> 
> ```bash
> mkdir -p ~/.agents
> mv ~/.antigravity/observations ~/.agents/observations   # L3 知見
> mv ~/.antigravity/sub-sessions ~/.agents/sub-sessions   # GPAC SSOT
> ```

<a id="gpac-deprecation"></a>

### 3. 非推奨の session-coordination（GPAC）

- **2027年1月1日（日本時間）** に非推奨としました。移行期間中は、利用者が GPAC または `session-coordination` を明示した場合に限り使用します。
- **2027年4月1日 09:00（日本時間）以降**、この告知の公開から90日以上経過した最初のリリースで、スキルと専用 CLI を削除する予定です。

新しい作業を別セッションに任せる場合、Herdr 環境では「herdr で別のエージェントに調査を依頼して」と指定できます。Herdr は別途導入が必要です。

進行中の任務は更新前に [GPAC の手順](skills/session-coordination/SKILL.md) に沿って `list` で確認し、子セッションで `report`、親セッションで `import` を済ませてください。`~/.agents/sub-sessions/` の記録は削除せず、Herdr への自動移行も行いません。

---

## 🔒 セキュリティ & プライバシー (Security & Privacy)

プロフェッショナルなツールとして、ユーザーの資産とプライバシーの保護を最優先事項として定義しています。

*   **100% ローカル実行**: 推論（Gemini API や Vertex AI 等の呼び出し）以外のすべての操作、スクリプト、知見の保存はローカル環境で完結します。
*   **透明な英知 (Transparent Knowledge)**: 採取された知見はすべて Markdown 形式で保存されます。暗号化や難読化は一切なく、ユーザーはいつでも自らの英知を監査・修正できます。
*   **最小権限の原則**: ツールはプロジェクトディレクトリおよび `~/.agents/` 内の規定のパス以外の領域には干渉しません。

---

## 📂 ディレクトリ構造

- **`skills/`**: コア・スキル (移植済み & オリジナル)
- **`observations/`**: 共有知見レイヤー (L2: Extension Shared)
- **`.agents/skills/`** : 開発中のメタ・スキル
- **`.agents/observations/`** : プロジェクト固有の知見 (L4: Project Local)
- **`agents/`**: サブエージェントのプロンプト定義
- **`scripts/`**: 運用支援ツール (`todo.mjs` 等)
- **`docs/`**: デザインドキュメント、実装計画、移植記録

---
*Created by AI Agent — A partner in self-evolving software engineering.*
