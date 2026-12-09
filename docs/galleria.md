# ギャラリアの読み取り調査票

今回の接続状況は未確認。Work CloudからWindows端末の設定や契約を観測していません。既知の環境メモは実測の代用にしません。作業者、JST日時、PC識別子「ギャラリア」、VS Codeの版・チャネル・起動方式を先に記録します。

| 読み取り対象 | 確認方法 | 公開研究票の記載 |
| --- | --- | --- |
| Windows | `winver` または PowerShellで `Get-CimInstance Win32_OperatingSystem` を実行し、VersionとBuildNumberを確認 | OS版・ビルド。機器IDやユーザー名は転記しない |
| VS Code | Help → About。PowerShellで `code --version`、利用時は `code-insiders --version` | 製品・チャネル・版・コミット・CPUアーキテクチャ |
| Agents window | パレットで `Chat: Open Agents window` を探し、認証せず入口を確認 | 表示の有無、起動した画面、適用ポリシーの有無、利用可否の根拠 |
| 拡張機能・重複 | `code --list-extensions --show-versions` とExtensions画面。実際に有効なプロファイルとRemote側を分ける | 公開可能な拡張のID・版・役割。差分/整形、AI補完、Git UI、デバッガーの重複と有効範囲 |
| ユーザー・ワークスペース設定 | SettingsでUser/Workspace/Folderを確認。JSONは画面内で必要なキーを選び、`@modified`で差分を確認 | 公開可能なキー名と効果。シェルの絶対パス、個人名、URL、環境変数の値は記録しない |
| プロファイル・キー | Manage → Profiles、Keyboard Shortcuts。キー競合検索を利用 | プロファイル数・用途・キーの担当範囲。エクスポートや同期変更なし |
| 開発ツール | `$PSVersionTable.PSVersion`、`git --version`、`gh --version`、`node --version`、`python --version`、`codex --version`、`gemini --version`。既存のCLIだけを確認 | 版または未導入。アカウント、トークン、環境変数の値、CLI設定全体は収集しない |
| Copilot・他AI | 拡張の有効状態、セッション対象リスト、現在の認証状態の表示 | 種類・認証済みかどうか・対象可否。アカウント名、鍵、課金詳細は記録しない |
| Remote | 左下の接続表示、Remote Explorer、導入済み拡張。必要なら `wsl --status` | 導入済み・利用中・接続未検証を区別。ホスト名、接続先、鍵パスを除く |

全項目は現時点でギャラリア未測定。版情報を書き出す場合も表示を手元で選別してから転記します。既存環境で認証や設定変更が必要な時点で調査票の該当項目を止めます。実験用には[合成サンプル](../fixtures/sample/)のコピーを開き、使い捨てユーザーデータと拡張ディレクトリを指定できます。既存プロファイルの変更を伴う検証は所有者の追加承認を待ちます。
