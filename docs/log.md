# 第1次研究の工程ログ

作業日 2026-12-09 JST。[管理Issue #2](https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2)。開始main `6557520b082fca61dbfc81716e985de4a862fa30`、tree `577bc7ca0ca8af5371b4d931c056966a43167091`、READMEのみ。基本方針と教材候補IDをIssue #1から引継ぎ。開始時に既存PRなしを確認。

| 工程 | 環境・主体・ツール | 成果と残件 |
| --- | --- | --- |
| A | Work Cloud、実装担当、Git／GitHub接続／Python | README・様式・ID・研究と教材の台帳 |
| B | Work Cloud、実装担当、公式Web閲覧 | 標準と追加機能を含む20分野。実測は研究002/003記録のみ |
| C | Work Cloud、実装担当、公式Web閲覧・VS Code CLI・Chrome | Stable 1.150.0、提供・契約条件、ブラウザー専用Agentsのサインイン画面。認証済みAgentsセッション未実施 |
| D | Work Cloud、実装担当、既存情報の照合・票作成 | ギャラリア未接続。読み取り手順を記載 |
| E | Work Cloud、実装担当、Node・Python・Git | 合成サンプル、Tasks・launch設定、worktree比較試行、検証ツール |
| F | Work Cloud、実装担当、ブラウザー操作・Git CLI | Web設定3経路×2回成功、別途初回観測失敗1回。Git 3/3、Node直接実行成功。端末・AI・ギャラリア実測残り |
| G | Work Cloud、実装担当、GitHub接続・JSON | 既存10件の教材候補を継承。制作先の変更なし |
| H | Work Cloud、実装担当、Markdown | 10構想を評価し、第2次着手順と機械可読スキーマ候補を記録 |

関連研究の審査記録は権限付きで参照。公開文書には研究範囲の対応だけを掲載。

## 証拠

中央保全規約 [v0.4.0採用記録](https://github.com/tetsujisugimori-coder/git-preservation-gate/blob/99959fbd2394589a7f99c82fc05c9a702c280dd4/docs/v0.4.0/adoption-record.md)。中央の発効は [PR #39](https://github.com/tetsujisugimori-coder/git-preservation-gate/pull/39) の統合時。本件は、依頼された案件内の参照として規約のLevel 1を適用。中央の採用と外部リポジトリへの一括展開は別。非機密の合成試行と公開可能な研究文書をGit履歴で管理し、別案件の承認票・保存先権限・保持年限は転用しません。現時点の合成ログは通常のGit管理対象。実アカウントでの画面・原ログを採る場合は分類してから別途適切な保存先と保持条件を確認します。

- Git比較の生出力は生成時に3ファイルへ保存し、Gitで同じバイトを管理。[研究003](research/003-cli-and-git.md)から参照。
- Web観測票はツールのアクセシビリティ観測と計測結果の転記。Agentsのサインイン画面はJPEG原バイトを観測の直後に保存。生動画・ブラウザーの全トレースは未採取。
- Stable配布物のSHA-256は `eec9b2fef7f202ea964c29f4ad27a0925f5980e4b9932207a6555cd875661105`（Linux x64、362,813,239 bytes）。配布物は再配布しない。
- GitHub Actionsのワークフローは追加せず、正式CIは起動しません。審査・リモート照合後の固定HEAD/treeはPR会話に記録します。

## 再開

親IssueにあるPRの固定版から、`python tools/check_registry.py`、`python -m unittest discover -s tools`、`python tools/worktree_trial.py`、`node fixtures/sample/sample.js`を実行。Work Localの接続確認後、[ギャラリア調査票](galleria.md)、[研究001](research/001-agents-window.md)の順に進めます。試験IDを保持し、未実施の項目に新しいattemptを追記します。
