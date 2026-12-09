# VS Code標準機能の棚卸し

2026-12-09 JST。公式資料の確認対象はデスクトップ安定版1.150.0周辺。キー表記はWindows/Linuxの標準例で、OSやユーザー割当で変わります。実操作の証拠は[研究002](research/002-standard-workflows.md)・[研究003](research/003-cli-and-git.md)に記録します。表の操作例には未実測の候補を含みます。

| 分野 | 標準・追加 | 目的と基本操作 | 設定・実用例 | 制約と関連機能 |
| --- | --- | --- | --- | --- |
| エディター | 標準 | ファイル編集。ステータスバーで言語、文字コード、改行を確認 | `editor.tabSize`。インデント幅を統一 | 言語別上書き。整形・補完の一部は言語拡張 |
| コマンドパレット | 標準 | `Ctrl+Shift+P`でコマンド名を検索 | キー割当から頻用コマンドを短縮 | 拡張の追加コマンドや現在のコンテキストで候補が変わる |
| ファイル・フォルダー | 標準 | Explorerからツリーを開く、追加・名前変更 | `files.exclude`で生成物を隠す | Explorerの表示除外と検索除外を別に確認 |
| ワークスペース | 標準 | Open Folder、Add Folder to Workspace | 単一フォルダーは`.vscode`、複数ルートは`.code-workspace`と各フォルダー設定 | 拡張ごとの複数ルート対応とWorkspace Trust |
| 検索・置換 | 標準 | `Ctrl+F`でファイル内、`Ctrl+Shift+F`で範囲横断 | `search.exclude`、正規表現、対象パス。変更前に結果確認 | 除外やignoreを確認。Git差分と併用 |
| エディター分割 | 標準 | Split Editorまたは`Ctrl+\\` | `workbench.editor.openSideBySideDirection`。原文とテストを並べる | タブのグループとワークスペースのルートは別 |
| ショートカット | 標準 | Keyboard Shortcutsを開き、キーや操作名を検索 | `when`で適用範囲を調整。ターミナルの競合を確認 | OS、キーボード配列、フォーカス、拡張に依存 |
| settings.json | 標準 | PreferencesのUser/Workspace JSONを開く | `editor.formatOnSave`などを適切な範囲に設定 | ユーザー、Remote、ワークスペース、フォルダー、言語、管理ポリシーで優先順位が変わる |
| keybindings.json | 標準 | Keyboard Shortcuts (JSON) を開く | command・key・whenを指定。既存割当を検索 | `terminal.integrated.commandsToSkipShell`等と併せて確認 |
| プロファイル | 標準 | Manage → Profilesで設定・拡張セットを切替 | 調査用と普段用に分ける。関連付けと適用範囲を確認 | 拡張・設定の共有や同期範囲に注意 |
| 設定同期 | 標準UI＋アカウント | Manage → Settings Syncで項目を選ぶ | 設定・キー・拡張・プロファイルの同期 | Stable/Insidersは既定で別。Remote側との拡張同期に制約 |
| 統合ターミナル | デスクトップ標準 | Terminal → New Terminal、端末の分割・選択 | `terminal.integrated.defaultProfile.*`。作業ディレクトリから同じCLIを実行 | シェル、PATH、Remote側ライフサイクルに依存 |
| PowerShell連携 | 標準端末＋外部シェル。言語支援は拡張 | 端末プロファイルでPowerShellを選定 | `terminal.integrated.profiles.windows`。スクリプトの補完やデバッグはMicrosoft PowerShell拡張を確認 | Windows PowerShell 5.1とPowerShell 7の実行ファイル・文字コードの差 |
| Git・GitHub | 組込みGit拡張＋外部Git。GitHub PR機能は追加拡張等 | Source Controlで差分、stage、ブランチ・worktreeを確認 | 実行中Gitの版と差分を確認。GitHub Pull Requests and Issuesでレビュー | リモート送信・認証・PR操作は経路ごとに条件を確認 |
| デバッグ | VS CodeのUI＋組込みJSデバッガ。言語別に追加 | Run and Debug、ブレークポイント、ステップ | `.vscode/launch.json`。サンプルのラベル配列を観測 | 対象ランタイム、マッピング、Workspace Trust |
| Tasks | デスクトップ標準 | Tasks: Run Task、既定のビルドタスク | `.vscode/tasks.json`。`process`型で固定のNodeスクリプト | 対象コマンドがPATHに必要。trustとOS差を確認 |
| スニペット | 標準＋拡張配布 | Configure Snippets、Insert Snippet | prefix／本文／タブ移動。繰り返すログ枠に使う | 言語と範囲を確認。補完の順位やTab割当が影響 |
| 拡張機能 | 管理UIは標準。機能は個別 | Extensionsで機能・発行者・有効範囲を確認 | `.vscode/extensions.json`は推薦。重複時はプロファイルで切り分け | 権限、信頼性、ローカル／Remoteの実行場所 |
| リモート開発 | Remote用拡張・実行先が必要 | Remote-SSH、Dev Containers、WSLで接続 | 左下の接続表示、拡張の配置とターミナル側PATHを確認 | 実行ホスト、アクセス権、対応OS、コンテナの準備 |
| AI関連 | Chat／Agentsの製品UI＋ハーネス・認証・契約等 | Chatの提案、エディターでのファイル確認、Agentsの委任・比較レビュー | [研究001](research/001-agents-window.md)のハーネスと承認を確認 | 提供状態、プラン、組織制御、実行対象が経路ごとに異なる |

公式資料 … [編集機能](https://code.visualstudio.com/docs/editing/getting-started/overview)、[設定](https://code.visualstudio.com/docs/configure/settings)、[キー](https://code.visualstudio.com/docs/configure/keybindings)、[プロファイル](https://code.visualstudio.com/docs/configure/profiles)、[同期](https://code.visualstudio.com/docs/configure/settings-sync)、[端末](https://code.visualstudio.com/docs/terminal/profiles)、[Tasks](https://code.visualstudio.com/docs/debugtest/tasks)、[リモート](https://code.visualstudio.com/docs/remote/remote-overview)。
