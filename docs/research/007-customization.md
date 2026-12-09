# VPL-007 Skills・Plugins・指示ファイルの境界

| 仕組み | 適用／読込 | 再利用と配布 | 版と権限の扱い |
| --- | --- | --- | --- |
| AGENTS.md | リポジトリまたはディレクトリ。実際の探索条件はハーネス依存 | Gitで導入。適用範囲を例題で確認 | 設定とシステム指示を別記録。OS権限は持たない |
| VS Codeカスタム指示 | ワークスペース全体、ファイル条件付き等。対象ハーネスを確認 | Markdownとパスで配布 | 設定スコープや読込優先順を製品の版ごとに確認 |
| カスタムエージェント | 作業ロールと使うツールを設定し、選択して開始 | 定義ファイル | 使えるツールとOSの実効権限を別記録 |
| Skills | 対応エージェントが対象タスクで読み込む手順と資料 | フォルダーで配布。メタデータは製品差あり | 起動条件と呼び出したスクリプトの権限を照合 |
| Agent Plugins | 同じ配布単位にSkills・指示・サーバー設定等を含められる | 対応マーケット等で導入 | インストールだけで全構成が有効になるとは限らない |
| VS Code Extensions | VS Code拡張ホスト。Desktop／Web／Remoteで対応が違う | Marketplace／VSIX等 | 拡張版、実行場所、Workspace Trustを観測 |
| MCP | クライアントから外部ツールを呼び出す接続 | サーバー設定と権限を利用環境ごとに確認 | ツール側とクライアント側の承認も別 |
| プロンプト・作業票 | 明示的に選択して実行する手順 | Markdown／JSONをGit管理 | 操作の適合は差分と検査で確かめる |

[合成の最小Skill](../../fixtures/phase2/customization/SKILL.md)を用意した。自動発見ディレクトリ外に置いており、実行者は許可された方法で内容を読む。利用する台帳検証スクリプトは入力と終了コードを手順内に明示する。

公式資料（2026-12-10 JST） [VS Code Custom Instructions](https://code.visualstudio.com/docs/agent-customization/custom-instructions) · [Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills) · [Agent Plugins](https://code.visualstudio.com/docs/agent-customization/agent-plugins)。実機の読み込み・優先順位測定は次便で各環境を固定して実施。
