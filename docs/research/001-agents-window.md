# VPL-001 Agents windowの徹底解剖

公式確認日 2026-12-09 JST。正式表記は **Agents window**。Stable 1.120でプレビュー公開。調査時点で安定版1.150.0がリリースされ、1.150の以前のInsidersノートに掲載された機能もあります。安定版の配布と個々のExperimental機能の有効化を別々に確認します。1.150の複数ルート、ブラウザー・GitHub Mobileでの継続等はExperimentalです。 [1.120](https://code.visualstudio.com/updates/v1_120) · [1.150](https://code.visualstudio.com/updates/v1_150)

| 項目 | 公式資料から確認した操作と条件 |
| --- | --- |
| 開く・画面 | エディターのタイトルバーから起動。セッション一覧、入力、人間の確認用の変更画面、対象セッションのターミナル等。設定・既定のプロファイルは通常のウィンドウと共有 |
| 開始とタスク割り当て | New Sessionで対象フォルダー、ハーネス、モデル、分離方式、権限を確認して入力。背景開始はAlt+Enter。別の依頼は別セッションに割り当て、一覧で追う |
| 並列と中断・終了 | 背景開始、一覧から戻る、生成の停止、アーカイブで片付ける操作は目的が異なる。未送信ドラフトの保存はExperimentalで既定オフ。ウィンドウを閉じた後のプロセス継続は対象・版ごとに追試 |
| コンテキスト | Add Contextと対象リポジトリを確認した上でファイル等を追加。Issue/PR URLも添付になり得る。実験には合成のファイルだけを使う |
| 差分、コードレビュー | Changesから差分とテストを確認。CloudならPR差分を確認。通常エディターへ移動して継続できる範囲はハーネス依存 |
| 承認と権限 | 実行前の権限モード、個別承認、差分レビュー、PRの受入はそれぞれ記録。保留中の操作対象と副作用を確認。既定設定だけでOSやネットワークの隔離を証明しない |
| Git分離 | Branchは対象フォルダーで編集。New Worktreeは別ディレクトリとブランチ。既存変更や未追跡データ、依存関係、ベースの取り違えを確認。Dev ContainerでのNew Worktreeは公式上非対応 |
| ターミナル | セッションのTerminalを開き、現在地とブランチを確かめてテスト。通常エディターの端末と同様、表示中の対象パスを記録 |
| ローカル・Cloud | ハーネスと実行場所を別に選ぶ。Copilot Cloudの対応リポジトリ、プラン、組織ポリシーを確認。リモートホストとGitHub Cloudを区別 |
| ログ・証拠 | 画面、合成入力、結果、実際のGit差分、テスト出力を試行IDで結ぶ。画面表示やチャット要約に加え、必要ならハーネスの診断も確認 |
| 役割分担 | 依頼・並列の進行・変更確認をAgents windowで扱い、複数ファイルの精密な編集・デバッグ・最終統合を通常ウィンドウで検証 |

公式資料 … [操作](https://code.visualstudio.com/docs/agents/run/agents-window)、[設定](https://code.visualstudio.com/docs/agents/run/agents-window-configuration)、[セッション](https://code.visualstudio.com/docs/agents/concepts/sessions)、[差分・取消](https://code.visualstudio.com/docs/agents/run/review-code-edits)、[worktree](https://code.visualstudio.com/docs/agents/run/worktrees)、[リモートセッション](https://code.visualstudio.com/docs/agents/run/remote-agent-sessions)。

## ハーネス・利用条件

| 経路 | 公式確認 | 実アカウント |
| --- | --- | --- |
| Copilotハーネス | GitHubのCopilot認証、契約・組織ポリシー・モデルごとの利用範囲を確認。CopilotのCloudターゲット、ローカルハーネス、ローカル実行のCopilotハーネスを区別。旧Localハーネスは2027年2月に削除予定で、通常エディターのChat向け | 未確認 |
| Codex Agent Host | Experimental。`chat.agentHost.codexAgent.enabled`。ChatGPT認証またはCopilot経由（公式記載はPro+）。公式にはChatGPT無料アカウントでも認証要件を満たす。利用枠や管理ポリシーは個別。通常ChatにAgent Host経路を出す設定は別 | 未確認 |
| OpenAI Codex拡張 | 通常エディターのChat向け統合。`chat.editor.codex.preferAgentHost`で通常Chat側の表示経路を選択できる。拡張の既存セッションはエディター側 | 未確認 |
| Claude | ドキュメント掲載のハーネス。Copilotまたは対応BYOK。Enterprise管理時は管理者許可を確認 | 未確認 |
| Gemini | 公式ハーネス一覧にGemini CLIのAgents window接続を確認できず。モデル選択、Gemini CLIを統合端末から使う経路、公式のIDE Companion連携はそれぞれ別 | 未確認 |

ブラウザーのAgents windowは公式上GitHubへのサインインが必要です。画面のGitHub、Google、Apple、GHE.comの入口は認証方法の選択肢です。各方法による実アカウントへの接続は未実施です。組織制御は別契約やアカウントでも上書きできない場合があります。料金・枠の実測は実アカウントに依存します。 [要件](https://code.visualstudio.com/docs/agents/run/agent-harnesses) · [Gemini CLI IDE連携](https://geminicli.com/docs/ide-integration/)

## 実操作記録

| 操作ID | 入力・実際・判定 |
| --- | --- |
| VPL-001-O01 | Debian 13.7、Stable 1.150.0（commit `c1c08d4bc39acf595a956a93846b9cd257d466af`）。ダウンロードのSHA-256を配布サーバーの応答と照合。CLI `--help` に `--agents` を確認。GUIは別プロファイルで起動を試みたが、初回はX11接続に失敗。X11の応答を確認できた別試行でも、ソケットの権限エラーが出てウィンドウ表示に到達しなかった。コマンドの掲載を確認。デスクトップ入口の操作は未実施 |
| VPL-001-O02 | Work Cloud Chrome、通常のVS Code for the Webでパレットに `Agents Window` を入力。似たウィンドウ操作5件を観測し、対象の起動コマンドは表示されず。対象はこのWebエディターのパレット |
| VPL-001-O03 | Work Cloud Chromeで[ブラウザー専用のAgents window](https://vscode.dev/agents)を開いた。New Session、Sessions、Workspace、Select Agent Hostを確認。Sign in to use Agentsのモーダルと送信無効を観測。認証画面まで実操作確認済み。[実画面](../evidence/agents-signed-out.jpg) |
| VPL-001-O04 | ギャラリアの通常エディターからの起動、実セッションの開始・停止・再開・アーカイブ、並列、実承認、差分レビュー、エディターとの往復、ローカル・Cloudの実行は未実施 |

VPL-001-O01〜O03の操作者はWork Cloudの実装担当。入出力と画面観測は [観測票](../evidence/web-observations.json) と[工程ログ](../log.md)。次回は使い捨てのサンプルを開き、単一タスクで承認前後のファイル差分を照合し、セッションを完結できる条件を確定する。次に二つのworktreeで独立した変更を作り、停止・再開・ターミナルの現在地を確認します。
