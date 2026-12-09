# 第2次研究 I〜W

総合 PARTIAL。2026-12-10 JST。所有者指定のWindowsを試行先としたが、選択された実行環境はWork Cloud（Debian/Linux）でギャラリア接続なし。Windows・VS Code実機・iPhoneによる観測は未実施。

| 工程 | 状態・結果 | 実行主体／使用ツール |
| --- | --- | --- |
| I | 第1次のHEAD `d3e5d4c8803cdfbf62d282585b9b08ac226a57db`、tree `2c00e32bba986194995e3b61ae1c760c3b8bca73` を再取得・照合。台帳3/10、単体9/9。独立審査のP3修正済み、限定PASSを継承。正式CI未新設・PR起点0。第1次全体HOLD | 親担当／Git 2.56.1・Python 3.12.16・GitHub |
| J | ギャラリア未接続。版・チャネル・拡張・認証とも実機観測0。読み取り票を再利用 | 実機未実施 |
| K・L | 認証済みAgents開始・承認・拒否・停止・再開・復元・差分レビュー 0。手順と画面状態の模擬展示を作成 | 実機未実施。Work Cloudで試作 |
| M | 実AI担当2体、別worktreeとブランチ。別ファイルと別行は統合成功。同一行は競合し、中止で復元。初回解消で欠けた別行を再試行で修正し、別cloneから全変更を照合。共有フォルダーの未コミット差分も別担当が読取 | Work Cloudの2担当＋統合担当／Git 2.56.1 |
| N | Copilot、Agents window、Codex Agent Host、Codex拡張、Codex CLI、Gemini CLIの比較表。CloudのCodex CLI版確認 0.172.0-alpha.2。認証済み比較未実施 | 親担当／公式文書、CloudのCLI |
| O | Tasks定義と共通ランナー。単体・デバッグ・JSON・Git・台帳・SHA-256を直接CLIで実行。PowerShell／統合端末／Tasks UI未実施 | 親担当／Python 3.12.16・Node 24.22.3・Git 2.56.1 |
| P | 合成デバッグの正常・異常・例外。Node CLIと組込みデバッガーを観測。VS Code GUIと人間との同条件比較は未実施 | 親担当／Node 24.22.3、AIによる原因説明 |
| Q | 指示・Skills・プラグイン・拡張・MCPの整理と読み取り試作。製品側の読込・優先順位は実機待ち | 親担当／公式文書、合成MD・JSON |
| R | Windows、VS Code Web、Remote、Work・Codex Local/Cloudを比較。Work Cloudと第1次Webが観測範囲 | 親担当／公式文書、選択されたCloud環境 |
| S | 関連10リポジトリの正式名・READMEを確認。Codex Cloud LabとHachibei Labを追加。共有候補を整理 | 親担当／GitHub |
| T | トップ、研究室6系統、比較、台帳2種、ロードマップ、関連一覧、模擬展示5種。検索、状態絞り込み、テーマ、キー操作、コピー、オフライン閲覧 | 親担当／HTML・CSS・JS・Python・Playwright |
| U | 研究10件、教材15件。既存10件の項目を保持し理解チェックを追加。新候補5件を追加 | 親担当／JSON台帳、Python検証器 |
| V | ローカル試験・ブラウザー試験を実施。正式CIの起点と固定版、結果はDraft PRに追記 | 親担当、別担当の固定版追試はPR記録を参照 |
| W | 合成原票をGit管理し、Windows確認版・独立審査・固定版照合の記録はPRとIssueに集約 | Git・GitHub |

[実AI統合の原JSON](evidence/phase2-ai-worktree.json) · [Node inspectorの原JSON](evidence/phase2-debug.json) · [研究・教材台帳](../registry/) · [ギャラリア・Agents再開手順](research/008-galleria-agents.md) · [横断研究](related-research.md) · [第1次 Draft PR #3](https://github.com/tetsujisugimori-coder/vscode-power-lab/pull/3)

## 正式CIと保全

2026-12-10 JSTに中央main `a70286b2ba68e811d460b14bd00f2a4a073160e9` のv0.4.0を確認。初回適用範囲は中央リポジトリの新規審査と規約解釈。今回の公開合成資料は第1次と同様のLevel 1としてGitで固定する。所有者用ZIPは確認用配布物。ギャラリアや認証済みの非公開原証拠の採取・保存が必要になったら、承認済み用途・実効アクセス・保持と直接再取得を別票で確認する。

正式CI候補は公開リポジトリの標準runner、最大2ジョブ、時間上限あり、Artifactアップロード・キャッシュ・有料APIなし。起動前に所有者のActions予算（停止設定を含む）、ストレージ表示、リポジトリのActions設定を読み取った。対象固定HEADのDraft PRへの `ci:verified` ラベル適用を起点とする。料金・ストレージの個人アカウント表示は公開資料に含めない。[中央規約](https://github.com/tetsujisugimori-coder/git-preservation-gate/blob/main/docs/v0.4.0/policy.md)。

第1次正式受入・第2次正式受入・マージ・公開はHOLD。Cloudの限定実測とギャラリアの残件は分けて追跡する。
