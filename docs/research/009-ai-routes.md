# VPL-009 Copilot・Codex・Geminiの経路比較

[研究ポータル](../../portal/index.html#comparison) の比較室は、入口、認証とモデル、承認・差分・継続、費用、今回の観測を収録。公式資料確認は2026-12-10 JST。ギャラリアの契約、モデル一覧、上限値は未観測。Work Cloudでは `codex --version` が 0.172.0-alpha.2。code／gemini／pwshのコマンドはPATHに見つからなかった。Windows側の導入状況は保留。

| 経路 | 利用時に別途固定する条件 |
| --- | --- |
| GitHub Copilot | 認証アカウントの種類、組織ポリシー、GitHub上のクラウド実行とVS Code作業の違い |
| Agents window | 画面を開いた場所、選択されたハーネス、workspace・worktree・Remote |
| Codex Agent Host | VS Code内のCodexハーネス、CopilotまたはChatGPTの契約、個人と組織のポリシー |
| VS CodeのCodex拡張 | 拡張版、Side Barでの起動、エディター差分とローカルコマンド、Cloud委任 |
| Codex CLI | シェルと作業ディレクトリ、承認とサンドボックス、ログ・セッション再取得 |
| Gemini CLI | Google・API・Vertex経路、権限、セッションの保存、モデルと上限。Agents window直接統合は参照資料で未確認 |

実測は同じ無害な作業指示を用い、選択可能なモデル名、認証前後、対象指定、1件の編集とコマンド、承認、差分、並列・停止・再開、結果保存を個別に採点する。料金は認証とプランを同時に記録し、固定のクォータ推定はしない。
公式資料 [VS Code Agents設定](https://code.visualstudio.com/docs/agents/run/agents-window-configuration) · [Codex IDE](https://developers.openai.com/codex/ide) · [Codex CLI](https://developers.openai.com/codex/cli) · [Gemini CLI認証](https://geminicli.com/docs/get-started/authentication/) · [Gemini CLIの料金・上限](https://geminicli.com/docs/resources/quota-and-pricing/)。
