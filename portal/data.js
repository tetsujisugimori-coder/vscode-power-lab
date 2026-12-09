window.VPL_DATA = {
  "articles": [
    {
      "id": "VPL-002",
      "sections": [
        "standard"
      ],
      "status": "measured",
      "title": "設定画面を開く3つの経路",
      "purpose": "マウス・キー・パレットで同じ画面にたどり着く",
      "target": "設定画面とコマンドパレット",
      "version": "Stable 1.150.0は第1次の調査基準",
      "environment": "第1次 Work Cloud／VS Code Web",
      "procedure": "メニュー、Ctrl+,、パレットの順に各2回比較",
      "result": "Webでは、マウス2操作・ショートカット1操作・パレット3操作で各2回成功しました。",
      "failure": "メニュー表示を初回の観測で拾えず、中断1回。ギャラリアは未測定。",
      "caution": "試行時間には観測待ちが含まれます。OSやキー配列をそろえて比較します。",
      "reproduce": "初期画面をそろえ、設定画面の表示を到達点にする。",
      "education": "programming-learning-lab",
      "record": "docs/research/002-standard-workflows.md",
      "command": "",
      "links": [
        [
          "研究管理 Issue #2",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2"
        ],
        [
          "第1次 Draft PR #3",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/pull/3"
        ],
        [
          "GitHubの固定研究記録",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/7e2db559a2b9ee619065e4ff63d113044de3ede3/docs/research/002-standard-workflows.md"
        ]
      ],
      "updated": "2026-12-10"
    },
    {
      "id": "VPL-001",
      "sections": [
        "agents"
      ],
      "status": "measured",
      "title": "Agents windowの起動入口",
      "purpose": "利用できる画面と認証前後の境界を確認する",
      "target": "code --agents／Webの認証入口",
      "version": "Stable 1.150.0",
      "environment": "第1次 Work Cloud／Webの専用入口",
      "procedure": "サインアウト状態でWebを開き、入力欄とサインイン導線を確認",
      "result": "Webで認証入口まで到達しました。デスクトップと認証済みセッションは実測待ちです。",
      "failure": "セッション作成・実行・承認・停止・再開は未実施。",
      "caution": "Webとデスクトップでは起動方式と認証条件が異なります。",
      "reproduce": "第1次固定版の手順と画面記録を参照。",
      "education": "Gemini-toranomaki",
      "record": "docs/research/001-agents-window.md",
      "command": "code --agents",
      "links": [
        [
          "研究管理 Issue #2",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2"
        ],
        [
          "第1次 Draft PR #3",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/pull/3"
        ],
        [
          "GitHubの固定研究記録",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/7e2db559a2b9ee619065e4ff63d113044de3ede3/docs/research/001-agents-window.md"
        ]
      ],
      "updated": "2026-12-10"
    },
    {
      "id": "VPL-004",
      "sections": [
        "git"
      ],
      "status": "measured",
      "title": "2つのworktreeでAI担当を分ける",
      "purpose": "担当を分けたときの見え方と統合結果を検証する",
      "target": "Git worktree／マージ／cherry-pick",
      "version": "Git 2.56.1",
      "environment": "第2次 Work Cloud／AI担当2体と統合担当",
      "procedure": "別worktreeで別ファイル・別行・同一行を2コミットに分け、順に統合",
      "result": "共有フォルダーで相手の未コミット変更を観測。別worktreeは別ファイル・別行を統合でき、同一行は競合し、中止・手動解消を確認しました。",
      "failure": "初回の競合解消では隣接する別行が欠落。再試行後に、両担当の変更を別cloneから照合しました。Agents windowでの並列試験は未実施。",
      "caution": "作業ファイルが分かれても、同じOSの権限で別worktreeを読める場合があります。",
      "reproduce": "CLI対照を実行し、研究記録でAI担当の観測対象を確認する。",
      "education": "programming-learning-lab／Gemini-toranomaki",
      "record": "docs/research/004-parallel-worktrees.md",
      "command": "python tools/worktree_trial.py",
      "links": [
        [
          "研究管理 Issue #2",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2"
        ],
        [
          "GitHubの固定研究記録",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/7e2db559a2b9ee619065e4ff63d113044de3ede3/docs/research/004-parallel-worktrees.md"
        ]
      ],
      "updated": "2026-12-10"
    },
    {
      "id": "VPL-003",
      "sections": [
        "git",
        "cli"
      ],
      "status": "measured",
      "title": "Git CLIで作業フォルダーを比較",
      "purpose": "担当を分けたときの見え方と統合結果を検証する",
      "target": "Git worktree／共有フォルダー／統合",
      "version": "第1次の記録参照",
      "environment": "第1次 Work Cloud／Git CLI",
      "procedure": "同じ合成試行を3回繰り返して変更・作業復元・競合を確認",
      "result": "共有フォルダーで未コミット変更が見え、別worktreeでは分かれました。競合を中止して統合前の状態に戻せました。",
      "failure": "第1次の比較では実際のAIセッション・デスクトップ統合端末を実行していません。",
      "caution": "作業ファイルが分かれても、同じOSの権限で別worktreeを読める場合があります。",
      "reproduce": "CLI対照を実行し、研究記録でAI担当の観測対象を確認する。",
      "education": "programming-learning-lab／Gemini-toranomaki",
      "record": "docs/research/003-cli-and-git.md",
      "command": "python tools/worktree_trial.py",
      "links": [
        [
          "研究管理 Issue #2",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2"
        ],
        [
          "第1次 Draft PR #3",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/pull/3"
        ],
        [
          "GitHubの固定研究記録",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/7e2db559a2b9ee619065e4ff63d113044de3ede3/docs/research/003-cli-and-git.md"
        ]
      ],
      "updated": "2026-12-10"
    },
    {
      "id": "VPL-005",
      "sections": [
        "cli"
      ],
      "status": "measured",
      "title": "Tasksと同じコマンドを端末から実行",
      "purpose": "作業環境によらず同じ入力と終了コードを記録する",
      "target": "Tasks設定、Pythonランナー、JSON・SHA-256",
      "version": "Python 3.12.16／Node.js 24.22.3",
      "environment": "第2次 Work Cloud／Linuxコマンドライン",
      "procedure": "単体・デバッグ・台帳・ポータル・Gitの検査を順に実行",
      "result": "直接CLIを実行し、終了コードと標準出力を確認できるようにしました。",
      "failure": "WindowsのPowerShell、統合端末、Tasks画面の実行は未実施。",
      "caution": "開発サーバーは127.0.0.1で起動します。原ログ用の出力ファイルはGitに含めません。",
      "reproduce": "リポジトリのルートでコマンドを実行する。",
      "education": "programming-learning-lab",
      "record": "docs/research/005-tasks-and-cli.md",
      "command": "python tools/phase2_lab.py run-all",
      "links": [
        [
          "研究管理 Issue #2",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2"
        ],
        [
          "VS Code Tasks",
          "https://code.visualstudio.com/docs/debugtest/tasks"
        ],
        [
          "GitHubの固定研究記録",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/7e2db559a2b9ee619065e4ff63d113044de3ede3/docs/research/005-tasks-and-cli.md"
        ]
      ],
      "updated": "2026-12-10"
    },
    {
      "id": "VPL-006",
      "sections": [
        "debug"
      ],
      "status": "measured",
      "title": "消えた1行をデバッグする",
      "purpose": "ログとステップ実行から小計がずれた理由を探す",
      "target": "Node.js inspector／VS Code launch設定／回帰試験",
      "version": "Node.js 24.22.3",
      "environment": "第2次 Work Cloud／Node CLIと組込みインスペクター",
      "procedure": "正常・誤計算・例外の3経路を観測し、変数と呼出経路を見る",
      "result": "正常は5、故障経路は3、異常入力はTypeError。回帰試験で3経路を識別できます。",
      "failure": "VS Codeデバッグ画面と人間の操作比較はギャラリアで再測定します。",
      "caution": "不具合は合成デモの故障モードに限られます。本番プロジェクトのデータは使用しません。",
      "reproduce": "デモ試験の実行後、VS Codeで該当行にブレークポイントを置きます。",
      "education": "programming-learning-lab",
      "record": "docs/research/006-debug-and-test.md",
      "command": "node --test fixtures/phase2/debug-demo.test.js",
      "links": [
        [
          "研究管理 Issue #2",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2"
        ],
        [
          "VS Code Debugging",
          "https://code.visualstudio.com/docs/debugtest/debugging"
        ],
        [
          "GitHubの固定研究記録",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/7e2db559a2b9ee619065e4ff63d113044de3ede3/docs/research/006-debug-and-test.md"
        ]
      ],
      "updated": "2026-12-10"
    },
    {
      "id": "VPL-007",
      "sections": [
        "extensions"
      ],
      "status": "official",
      "title": "指示ファイル・Skills・Pluginsの適用範囲",
      "purpose": "製品ごとの読込条件と権限の差を比較する",
      "target": "AGENTS.md／指示ファイル／Skills／Agent Plugins／拡張／MCP",
      "version": "公式資料確認 2026-12-10 JST",
      "environment": "Work Cloud／公式資料・合成プロトタイプ",
      "procedure": "同じ読み取り検査を人向け手順とAI向け指示で表現し、対象製品別に確認",
      "result": "製品ごとに読込条件が異なるため、台帳検証を再利用できる最小構成として実装しました。",
      "failure": "実際のVS Codeでの認識、配布、MCP接続は未実施。",
      "caution": "手順の指示やSkills自体でOSの操作権限は変わりません。",
      "reproduce": "サンプル指示内の検査コマンドをリポジトリルートから実行。",
      "education": "Gemini-toranomaki",
      "record": "docs/research/007-customization.md",
      "command": "python tools/check_registry.py",
      "links": [
        [
          "研究管理 Issue #2",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2"
        ],
        [
          "VS Codeの指示ファイル",
          "https://code.visualstudio.com/docs/agent-customization/custom-instructions"
        ],
        [
          "VS Code Agent Plugins",
          "https://code.visualstudio.com/docs/agent-customization/agent-plugins"
        ],
        [
          "GitHubの固定研究記録",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/7e2db559a2b9ee619065e4ff63d113044de3ede3/docs/research/007-customization.md"
        ]
      ],
      "updated": "2026-12-10"
    },
    {
      "id": "VPL-008",
      "sections": [
        "agents"
      ],
      "status": "pending",
      "title": "承認・停止・再開を実機で観測",
      "purpose": "変更の承認とセッションの停止後の状態を確かめる",
      "target": "デスクトップAgentsの単一セッション",
      "version": "ギャラリアの版は未観測",
      "environment": "Work Local／ギャラリア接続待ち",
      "procedure": "合成サンプルで単一セッションを開始し承認・拒否・停止・再開を順に記録",
      "result": "調査票を整備しました。ギャラリアでの認証済み実セッションは0件です。",
      "failure": "実機接続・サインイン・利用可能なハーネスの判定が必要。",
      "caution": "無害な操作だけを使い、表示名と個人設定を原票から除きます。",
      "reproduce": "ギャラリアの読み取り票から始め、アプリで承認を選べる画面を確認。",
      "education": "Gemini-toranomaki",
      "record": "docs/research/008-galleria-agents.md",
      "command": "",
      "links": [
        [
          "研究管理 Issue #2",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2"
        ],
        [
          "Agents window公式ガイド",
          "https://code.visualstudio.com/docs/agents/run/agents-window"
        ],
        [
          "GitHubの固定研究記録",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/7e2db559a2b9ee619065e4ff63d113044de3ede3/docs/research/008-galleria-agents.md"
        ]
      ],
      "updated": "2026-12-10"
    },
    {
      "id": "VPL-009",
      "sections": [
        "agents",
        "cli"
      ],
      "status": "official",
      "title": "Copilot・Codex・Geminiの入口を比較",
      "purpose": "起動、認証、承認と課金の条件を比較する",
      "target": "Copilot／Agents／Codex Agent Host／Codex拡張・CLI／Gemini CLI",
      "version": "公式資料確認 2026-12-10 JST",
      "environment": "Work Cloud／公式資料およびCodex CLIの版確認",
      "procedure": "入口別の表を基にモデルと認証条件を照合し、実機で表示された選択肢を追記する",
      "result": "6経路を整理しました。モデル表示・契約別上限はギャラリアで確認する項目です。",
      "failure": "三社の認証済み比較は未実施。Gemini CLIのAgents直接統合は参照した資料で未確認。",
      "caution": "同じモデル名でも、実行側の承認・ツール・料金枠は利用経路に依存します。",
      "reproduce": "AI開発環境比較室の各公式資料を開く。",
      "education": "Gemini-toranomaki",
      "record": "docs/research/009-ai-routes.md",
      "command": "",
      "links": [
        [
          "研究管理 Issue #2",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2"
        ],
        [
          "Agents windowの構成",
          "https://code.visualstudio.com/docs/agents/run/agents-window-configuration"
        ],
        [
          "Gemini CLIの認証",
          "https://geminicli.com/docs/get-started/authentication/"
        ],
        [
          "GitHubの固定研究記録",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/7e2db559a2b9ee619065e4ff63d113044de3ede3/docs/research/009-ai-routes.md"
        ]
      ],
      "updated": "2026-12-10"
    },
    {
      "id": "VPL-010",
      "sections": [
        "standard",
        "cli"
      ],
      "status": "planned",
      "title": "Web・デスクトップ・リモートの同条件比較",
      "purpose": "ファイル・GUI・後から再開できる状態を同じ尺度で測る",
      "target": "Windows／VS Code Web／Remote／Work／Codex",
      "version": "各環境で固定する",
      "environment": "第3次の実測候補",
      "procedure": "同じ合成フォルダーと復旧チェックポイントを使う",
      "result": "比較表に実行先と観測状態を登録しました。統一条件の試行は次回の候補です。",
      "failure": "リモート接続の開始・iPhone引継ぎは未実施。",
      "caution": "既に利用可能な経路で試験した範囲を明記します。",
      "reproduce": "環境別の記録票に版、実行先、ファイル差分、作業の再開方法を記録。",
      "education": "両教材リポジトリ",
      "record": "docs/research/010-execution-environments.md",
      "command": "",
      "links": [
        [
          "研究管理 Issue #2",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2"
        ],
        [
          "VS Code Web",
          "https://code.visualstudio.com/docs/remote/vscode-web"
        ],
        [
          "GitHubの固定研究記録",
          "https://github.com/tetsujisugimori-coder/vscode-power-lab/blob/7e2db559a2b9ee619065e4ff63d113044de3ede3/docs/research/010-execution-environments.md"
        ]
      ],
      "updated": "2026-12-10"
    }
  ],
  "comparison": [
    {
      "name": "GitHub Copilot",
      "route": "VS CodeのChat／GitHub上の機能は別経路",
      "auth": "GitHub・Copilotプラン。組織ポリシーとモデル選択を確認",
      "review": "選択ハーネスの承認、差分、履歴に依存",
      "cost": "プラン別のAIクレジット・上限",
      "observation": "公式資料。ギャラリア未接続",
      "source": "https://code.visualstudio.com/docs/setup/copilot"
    },
    {
      "name": "Agents window",
      "route": "デスクトップの専用ウィンドウ／ブラウザー経路",
      "auth": "ハーネス・端末依存。ブラウザーはGitHub認証",
      "review": "作業先・差分・セッション管理。停止／再開は実測待ち",
      "cost": "選択したハーネスと契約に依存",
      "observation": "第1次はWeb認証入口まで",
      "source": "https://code.visualstudio.com/docs/agents/run/agents-window"
    },
    {
      "name": "Codex Agent Host",
      "route": "対応VS CodeからCodexハーネスを選択",
      "auth": "CopilotまたはChatGPT経路。組織ポリシー等に依存",
      "review": "Codexの承認プリセット。差分・履歴はホスト側",
      "cost": "選んだ契約に依存",
      "observation": "公式資料。実機未接続",
      "source": "https://code.visualstudio.com/docs/agents/run/agents-window-configuration"
    },
    {
      "name": "VS Code Codex拡張",
      "route": "通常のVS Codeの拡張サイドバー",
      "auth": "ChatGPTまたは対応するAPI経路。モデルは契約等に依存",
      "review": "エディターの差分確認とCodexの権限設定",
      "cost": "プランの利用枠／API従量",
      "observation": "公式資料。拡張とAgent Hostは別経路",
      "source": "https://developers.openai.com/codex/ide"
    },
    {
      "name": "Codex CLI",
      "route": "シェルで codex。統合端末経由でも同じCLI",
      "auth": "ChatGPT・対応API経路。モデルは版・契約に依存",
      "review": "承認・サンドボックス・履歴のCLI設定",
      "cost": "プランの利用枠／API従量",
      "observation": "Work Cloudで版のみ 0.172.0-alpha.2",
      "source": "https://developers.openai.com/codex/cli"
    },
    {
      "name": "Gemini CLI",
      "route": "シェルで gemini。Agentsへの直接統合は未確認",
      "auth": "Google、Gemini API、Vertex AI。モデルは経路依存",
      "review": "承認モードとセッション機能を実機で確認予定",
      "cost": "認証方式・プラン別制限",
      "observation": "公式資料。ギャラリア未接続",
      "source": "https://geminicli.com/docs/resources/quota-and-pricing/"
    }
  ],
  "environments": [
    [
      "Windowsローカル",
      "PC側のファイルと既存CLI",
      "デスクトップ／既存認証。iPhoneからの接続は別工程",
      "差分・ログを選別して取得",
      "ギャラリア未接続"
    ],
    [
      "VS Code Web",
      "ブラウザーのファイル操作と利用可能な拡張。実行先は接続方式依存",
      "ブラウザー。Agents Webの認証条件は別",
      "第1次は設定画面と認証入口を記録",
      "第1次の範囲のみ実測"
    ],
    [
      "VS Code Remote",
      "SSH／コンテナーなど接続先で実行",
      "クライアントとリモートホスト。iPhone経路は未調査",
      "ホスト上のGit・ログと切断時の再開を測定予定",
      "公式資料"
    ],
    [
      "Work Local",
      "選択したローカルの作業領域",
      "デスクトップ接続・認証は実機で確認",
      "引継ぎと成果取得を次回測定",
      "未接続"
    ],
    [
      "Work Cloud",
      "Linux作業領域、Git／Node／Python。ループバック配信可",
      "実機GUIへの接続なし。GitHubは接続工具で確認",
      "固定版を別取得して再実行",
      "第2次で利用"
    ],
    [
      "Codex Local",
      "Codexが接続したOSの作業領域",
      "CLI／アプリ経路依存。実効権限を記録する",
      "コミット・セッションの復元条件を比較予定",
      "Windows未検証"
    ],
    [
      "Codex Cloud",
      "クラウドタスクの作業領域",
      "サービス認証・リポジトリ権限に依存",
      "差分・成果物と中断後の再開を分けて測定",
      "関連研究。今回の直接試験なし"
    ]
  ],
  "exhibits": [
    {
      "title": "VS Code操作経路",
      "prompt": "設定画面を開く方法を選んで、必要だった操作数を比べます。",
      "initial": "操作経路を選択してください。",
      "options": [
        [
          "マウス",
          "メニューを開く → 設定。第1次のWeb観測は2操作。"
        ],
        [
          "ショートカット",
          "Ctrl+,。第1次のWeb観測は1操作。"
        ],
        [
          "パレット",
          "パレットを開く → 設定を検索 → 選択。第1次のWeb観測は3操作。"
        ]
      ]
    },
    {
      "title": "Git worktreeの作業分離",
      "prompt": "担当Aが保存した未コミット差分の見え方を比べます。",
      "initial": "2人の作業開始時は同じコミットです。",
      "options": [
        [
          "同じフォルダー",
          "Aが変更 → Bが状態を確認\n同じ作業ファイルを参照するためBにも差分が見えます。"
        ],
        [
          "別worktree",
          "Aが変更 → Bが状態を確認\nB側の作業ファイルは元のままです。各担当のパスを確認します。"
        ]
      ]
    },
    {
      "title": "Gitマージ競合",
      "prompt": "同じ行を別々に変更した場合の統合操作を比べます。",
      "initial": "共通の行は heading=base です。",
      "options": [
        [
          "競合を発生",
          "A: heading=agent-left\nB: heading=agent-right\nGitが統合を停止しました。"
        ],
        [
          "中止して戻す",
          "統合を中止。開始前のコミットと作業ファイルを確認します。"
        ],
        [
          "内容を読んで解消",
          "例: heading=agent-left+agent-right\n判断した行を保存し、差分と回帰を確認して統合を続けます。"
        ]
      ]
    },
    {
      "title": "AIエージェントの役割分担",
      "prompt": "3つの役割から、それぞれが確認するものを見ます。",
      "initial": "共通の開始コミットと担当範囲を指定します。",
      "options": [
        [
          "開発A",
          "入力の処理を担当。指定されたパスの差分と試験結果を残します。"
        ],
        [
          "開発B",
          "表示の処理を担当。別worktreeで作業し、統合担当にコミットを渡します。"
        ],
        [
          "審査担当",
          "固定版を別取得し、合格例・異常例と差分を再確認します。"
        ]
      ]
    }
  ],
  "projects": [
    [
      "google-ai-power-lab",
      "Gemini、Antigravity、Google AI Studioの研究。",
      "https://github.com/tetsujisugimori-coder/google-ai-power-lab"
    ],
    [
      "Codex Cloud Lab",
      "クラウド環境での実行・タスク管理・引継ぎの関連研究。",
      ""
    ],
    [
      "Codex-Orchestration-Lab",
      "複数AIの分担と統括の関連研究。",
      ""
    ],
    [
      "Codex-Sandbox-Research",
      "実行権限と隔離の関連研究。",
      ""
    ],
    [
      "Hachibei-Lab",
      "八兵衛の継続作業・引継ぎの研究。",
      "https://github.com/tetsujisugimori-coder/Hachibei-Lab"
    ],
    [
      "chatGPT-lab",
      "ChatGPT・Work、接続アプリと実行経路の研究。",
      "https://github.com/tetsujisugimori-coder/chatGPT-lab"
    ],
    [
      "github-actions-reliability-lab",
      "CIの再実行、ジョブ出力、成果物の信頼性。",
      "https://github.com/tetsujisugimori-coder/github-actions-reliability-lab"
    ],
    [
      "git-preservation-gate",
      "証拠保全・正式受入の判断。",
      "https://github.com/tetsujisugimori-coder/git-preservation-gate"
    ],
    [
      "programming-learning-lab",
      "プログラミングと開発環境の実践教材。",
      "https://github.com/tetsujisugimori-coder/programming-learning-lab"
    ],
    [
      "gemini-toranomaki",
      "Gemini・他のAIサービスと関連技術の教材制作先。",
      "https://github.com/tetsujisugimori-coder/gemini-toranomaki"
    ]
  ],
  "roadmap": [
    [
      "ギャラリアの読取",
      "実機待ち",
      "既存環境の版・認証状態・プロファイル・導入済み拡張を最小限の記録で確認。"
    ],
    [
      "Agents単一セッション",
      "実機と認証待ち",
      "承認、停止、再開、アプリ再起動後の復元を同じ合成作業で比較。"
    ],
    [
      "AI並列開発",
      "Cloud合成実測／実機待ち",
      "Cloudで得た統合結果を基準に、ギャラリアのAgentsセッションで再測定。"
    ],
    [
      "ポータル・教材供給",
      "試作",
      "検索と状態表示を使い、実測が揃った題材を教材制作先へ渡す。"
    ],
    [
      "正式CIと正式受入",
      "起動条件を確認後",
      "予算・ストレージ・起点・固定版を確認し、正式CIと証拠保全の結果を照合。"
    ]
  ],
  "education": [
    {
      "id": "EDU-001",
      "title": "コマンドパレット",
      "audience": "入門の利用者",
      "objective": "操作名を検索して開く",
      "prerequisites": "Windows/Linuxのキー入力",
      "difficulty": "入門",
      "research_id": "VPL-002",
      "example": "設定UIを検索",
      "exercise": "マウスと操作数を比較",
      "caution": "文言と配列は環境差あり",
      "status": "Webで実操作確認済み",
      "destination": "programming-learning-lab",
      "priority": 1,
      "check": "名称だけ分かる操作を探すとき、どの画面を開きますか？"
    },
    {
      "id": "EDU-002",
      "title": "マルチカーソル",
      "audience": "初級の利用者",
      "objective": "複数個所を一括編集する",
      "prerequisites": "基本編集",
      "difficulty": "初級",
      "research_id": "VPL-002",
      "example": "サンプルのラベルを選択",
      "exercise": "同じ文字列を限定置換",
      "caution": "意図しない一致を確認",
      "status": "未調査",
      "destination": "programming-learning-lab",
      "priority": 3,
      "check": "同じ文字列でも変更したい箇所が限られるとき、何を確認しますか？"
    },
    {
      "id": "EDU-003",
      "title": "用途別プロファイル",
      "audience": "初級の利用者",
      "objective": "用途ごとに設定を揃える",
      "prerequisites": "拡張と設定の基本",
      "difficulty": "初級",
      "research_id": "VPL-002",
      "example": "使い捨てプロファイルを確認",
      "exercise": "調査用設定の適用範囲を比較",
      "caution": "同期・共有範囲を確認",
      "status": "公式資料確認済み",
      "destination": "programming-learning-lab",
      "priority": 2,
      "check": "プロファイルを切り替えたあと、どの拡張が有効かはどこで見ますか？"
    },
    {
      "id": "EDU-004",
      "title": "settings.jsonの設定階層",
      "audience": "中級の利用者",
      "objective": "有効値の設定元を判定する",
      "prerequisites": "簡単なJSON",
      "difficulty": "中級",
      "research_id": "VPL-002",
      "example": "UserとWorkspaceを比較",
      "exercise": "同じキーの有効値を説明",
      "caution": "言語・Remote・管理設定",
      "status": "公式資料確認済み／設定UIの入口はWeb実測",
      "destination": "programming-learning-lab",
      "priority": 2,
      "check": "UserとWorkspaceで異なる設定を指定した場合、どうやって実効値を確かめますか？"
    },
    {
      "id": "EDU-005",
      "title": "Git Worktreeによる並行開発",
      "audience": "中級の利用者",
      "objective": "二人分の作業場所と変更を判定する",
      "prerequisites": "Git status・diff・commit",
      "difficulty": "中級",
      "research_id": "VPL-003",
      "example": "worktree試行を実行",
      "exercise": "同じ行の統合競合を確認",
      "caution": "作業ファイル以外のリソースは共有され得る",
      "status": "LinuxのGitで実測・同一環境3回",
      "destination": "programming-learning-lab",
      "priority": 1,
      "check": "別worktree同士で同じ行を変更すると、どこで問題が現れますか？"
    },
    {
      "id": "EDU-006",
      "title": "Agents windowの基本操作",
      "audience": "初級の利用者",
      "objective": "セッションと変更確認の画面を見分ける",
      "prerequisites": "VS Code基本操作",
      "difficulty": "初級",
      "research_id": "VPL-001",
      "example": "合成タスクと差分を開く",
      "exercise": "停止・再開・アーカイブを観察",
      "caution": "契約・版・権限差",
      "status": "公式資料確認済み／認証済み操作未実施",
      "destination": "Gemini-toranomaki",
      "priority": 2,
      "check": "Agents windowと元のエディターを切り替えたとき、どの作業領域を見ていますか？"
    },
    {
      "id": "EDU-007",
      "title": "Codex Agent Hostの導入",
      "audience": "中級の利用者",
      "objective": "認証とハーネスの経路を判断する",
      "prerequisites": "GitとAI支援操作",
      "difficulty": "中級",
      "research_id": "VPL-001",
      "example": "ハーネス一覧を確認",
      "exercise": "拡張とAgent Hostの対象画面を照合",
      "caution": "Experimental、組織管理、利用枠",
      "status": "公式資料確認済み",
      "destination": "Gemini-toranomaki",
      "priority": 3,
      "check": "Codexのハーネスと拡張を区別するために、どの入口を記録しますか？"
    },
    {
      "id": "EDU-008",
      "title": "CopilotとCodexのSkills共通化",
      "audience": "上級の利用者",
      "objective": "共用できる指示とツールを判別する",
      "prerequisites": "各ハーネスとSkills",
      "difficulty": "上級",
      "research_id": "VPL-003",
      "example": "固定指示を適用",
      "exercise": "同じ入力で利用可能な機能を比較",
      "caution": "共有仕様と実行権限を確認",
      "status": "未調査",
      "destination": "Gemini-toranomaki",
      "priority": 4,
      "check": "別製品にSkillを持ち込むとき、どの読込条件を確認しますか？"
    },
    {
      "id": "EDU-009",
      "title": "自作Agent Plugins",
      "audience": "上級の利用者",
      "objective": "適用範囲と手動審査を設計する",
      "prerequisites": "ハーネス・拡張・Git",
      "difficulty": "上級",
      "research_id": "VPL-001",
      "example": "合成プラグインの仕様を読む",
      "exercise": "権限が不要な入力例を作る",
      "caution": "適用するプロバイダーと版の差",
      "status": "未調査",
      "destination": "Gemini-toranomaki",
      "priority": 4,
      "check": "Agent PluginにMCPを含めるとき、どこで実行されるかをどう確認しますか？"
    },
    {
      "id": "EDU-010",
      "title": "複数AIによる開発と独立審査",
      "audience": "上級の利用者",
      "objective": "作業・結果・承認の担当を追跡する",
      "prerequisites": "worktree・レビュー",
      "difficulty": "上級",
      "research_id": "VPL-003",
      "example": "固定版と差分を確認",
      "exercise": "異なる担当の変更を照合",
      "caution": "実AI並列と技術審査は個別に検証",
      "status": "Git作業領域の対照確認済み／実AI並列未実施",
      "destination": "Gemini-toranomaki",
      "priority": 3,
      "check": "別の審査担当は、何の版を固定して再実行する必要がありますか？"
    },
    {
      "id": "EDU-011",
      "title": "別worktreeの変更と統合",
      "audience": "Gitを使い始めた人",
      "prerequisites": "commitとbranch",
      "objective": "異なる行と同一行の統合結果を説明する",
      "difficulty": "初級",
      "research_id": "VPL-004",
      "example": "合成ファイルの担当を左右に分ける",
      "exercise": "同じ見出しを変え、競合を中止して再試行する",
      "check": "worktreeを分けても同じ行が競合する理由は？",
      "caution": "環境・版・検証状態を確認してから教材へ採用",
      "status": "Work CloudでAI担当2体を実測",
      "destination": "programming-learning-lab",
      "priority": 2
    },
    {
      "id": "EDU-012",
      "title": "Tasksから同じ検証を呼ぶ",
      "audience": "VS Code初級",
      "prerequisites": "Pythonと端末の起動",
      "objective": "実行経路と終了コードを照合できる",
      "difficulty": "初級",
      "research_id": "VPL-005",
      "example": "台帳検証を直接CLIで実行する",
      "exercise": "同じ操作をTasksから呼び、出力を比較する",
      "check": "2経路の結果を同じと判断するには何を見ますか？",
      "caution": "環境・版・検証状態を確認してから教材へ採用",
      "status": "直接CLI確認。Tasks／PowerShell実機待ち",
      "destination": "programming-learning-lab",
      "priority": 2
    },
    {
      "id": "EDU-013",
      "title": "ログ・デバッガーで欠けた行を探す",
      "audience": "JavaScript初級",
      "prerequisites": "配列とfor",
      "objective": "呼出元と入力の変化から故障箇所を説明する",
      "difficulty": "初級",
      "research_id": "VPL-006",
      "example": "故障経路で総数を確認する",
      "exercise": "正しい入力と故障時の入力を比べ、回帰を実行する",
      "check": "ループ手前でどの変数を見ると、欠けた1行に気づけますか？",
      "caution": "環境・版・検証状態を確認してから教材へ採用",
      "status": "Node CLI・inspector対照。VS Code画面は未検証",
      "destination": "programming-learning-lab",
      "priority": 2
    },
    {
      "id": "EDU-014",
      "title": "AI向け読み取り手順を設計する",
      "audience": "AIを使い始めた開発者",
      "prerequisites": "台帳とJSONの基礎",
      "objective": "前提・許可範囲・失敗時の引継ぎを書く",
      "difficulty": "初級",
      "research_id": "VPL-007",
      "example": "台帳検証の最小Skillを読む",
      "exercise": "別製品で読込条件だけを確認する",
      "check": "Skillの指示でOSの操作権限は変わりますか？",
      "caution": "環境・版・検証状態を確認してから教材へ採用",
      "status": "公式資料と合成試作確認。製品での読込未検証",
      "destination": "Gemini-toranomaki",
      "priority": 2
    },
    {
      "id": "EDU-015",
      "title": "承認から停止・再開までを追う",
      "audience": "AIエージェント初級",
      "prerequisites": "VS Codeでフォルダーを開く",
      "objective": "承認対象と保存済み差分を確認する",
      "difficulty": "初級",
      "research_id": "VPL-008",
      "example": "合成セッションの開始と承認",
      "exercise": "承認拒否、停止、再開、アプリ再起動で状態を記録する",
      "check": "停止した直後、どこで変更済みのファイルを確かめますか？",
      "caution": "環境・版・検証状態を確認してから教材へ採用",
      "status": "模擬展示のみ。認証済み実機待ち",
      "destination": "Gemini-toranomaki",
      "priority": 2
    }
  ]
};
