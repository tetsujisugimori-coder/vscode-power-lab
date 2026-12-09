# VPL-003 AIとCLIの統合開発環境

## VPL-003-E01　Git worktree比較

2026-12-09 JST。Work Cloud Debian 13.7 x86_64、Git 2.56.1、Python 3.12.16、VS Codeを介さないCLI対照。操作者は実装担当、Pythonの `subprocess` で起動。固定入力は[合成サンプル](../../fixtures/sample/)のコピー。試行ごとにOSの一時領域に新規リポジトリを初期化し、外部リモートは作成しません。

| 条件 | 期待・操作 | 実際 |
| --- | --- | --- |
| 同じ作業ディレクトリ | 担当Aが未コミットの変更。担当Bが同じ作業ディレクトリで差分を読む | 3/3で `notes.txt` が見える |
| worktreeを2つ | 同一ベースから別ブランチとフォルダー。Aのみ編集後、Bとmainの状態・Bのファイルを確認 | 3/3でB/mainはクリーン、Bのファイルは元の内容 |
| 中断から復帰 | Aでcommit後、別のGitプロセスからブランチ・コミット・クリーン状態を確認 | 3/3で復帰点を特定 |
| 統合時の衝突 | 2担当が同じ行を編集。A統合後、B統合と中止を確認 | 3/3で期待どおりmergeが終了1、競合パスは `notes.txt`。abort後にAのHEADとクリーン状態を復元 |

Gitコマンド28回／試行（確認・後片付け含む）、92／81／79 ms。序盤のcopytreeを除いたスクリプト内部計時。複数AIの同時実行は未実施。この試験では二者の操作を同一実装担当が順に行いました。Gitの分離は作業ファイルとブランチに有効です。依存関係、共有サービス、アカウント、アクセス権、AIのセッション履歴は別途観測します。改善候補は同時操作、異なるファイルを編集する無衝突対照、OSごとの改行差、依存生成物と中断時の未コミット復旧です。

```text
python tools/worktree_trial.py
node fixtures/sample/sample.js
```

Node v24.22.3の直接実行は `ready=2`。Git比較の生出力は [1回目](../evidence/worktree-1.json)、[2回目](../evidence/worktree-2.json)、[3回目](../evidence/worktree-3.json)。

| 経路 | 今回の確認 |
| --- | --- |
| VS Code × PowerShell | 公式の端末プロファイル設定を確認。Windows PowerShell 5.1／PowerShell 7の端末統合は未実施 |
| VS Code × Git | 公式の組込みSource Controlを確認。今回の変更・復帰・統合はGit CLI。デスクトップのSource Control操作は未実施 |
| VS Code × Codex CLI | Cloudの `codex --version` は0.172.0-alpha.2。VS Code端末からの起動・認証・実タスクは未実施 |
| VS Code × Gemini CLI | [公式IDE連携](https://geminicli.com/docs/ide-integration/)の経路を確認。CloudにCLIなし。VS Code統合端末、Companion、認証は未実施 |
| VS Code × GitHub Copilot | 公式条件を確認。実契約・認証・実セッションは未実施 |
| Agents window × 従来の端末 | 公式上のセッション端末の対象を記録。今回のWeb実行ではTerminal作成コマンドが候補に出ず、デスクトップは起動制約。両端末の比較は未実施 |

関連研究の Codex-Orchestration-Lab はブローカー・実行権限や中断復旧の検証を扱い、Codex-Sandbox-Research はWindowsの権限・隔離の調査を扱います。本研究の観測対象はVS Code利用者から見えるフォルダー・差分・作業の引き継ぎです。既存の隔離判定・実行許可は両プロジェクトの記録を参照します。
