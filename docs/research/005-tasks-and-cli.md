# VPL-005 Tasks・PowerShell・CLI連携

VS Codeでリポジトリのルートを開き、Command Paletteの Tasks: Run Task から `VPL:` を検索する。既存のPython 3.10以上、Git、Node.jsが必要。PowerShellではリポジトリ直下から表のコマンドを入力する。同じprocess型タスクを `.vscode/tasks.json` に収録。

| 操作 | CLI |
| --- | --- |
| ローカル配信 | `python -m http.server 4176 --bind 127.0.0.1 --directory portal` |
| 単体試験／デバッグ回帰 | `python tools/phase2_lab.py unit` ／ `python tools/phase2_lab.py demo` |
| Git状態／Git比較回帰 | `python tools/phase2_lab.py git` ／ `python tools/phase2_lab.py worktree` |
| ログ取得 | `python tools/phase2_lab.py log --output vpl-local-log.json` |
| JSON・台帳・ポータル | `python tools/phase2_lab.py json` ／ `python tools/phase2_lab.py registry` ／ `python tools/phase2_lab.py portal` |
| SHA-256／一覧 | `python tools/phase2_lab.py hash` ／ `python tools/phase2_lab.py manifest --output vpl-local-manifest.json` |
| 一括 | `python tools/phase2_lab.py run-all` |

除外設定のあるローカルログでも公開前に中身を確認する。ログは既存ファイルを上書きしない。合成ファイル一覧は明示リストから作り、個人設定や全作業領域の探索は行わない。正式な証拠保存判断は別に記録する。
CLIは終了コードと原出力を読む。Tasksは起動場所と問題表示をそろえ、AI実行は実行主体・承認・作業領域・原出力を記録する。Work Cloudで直接CLIを実行。PowerShellとVS Code Tasks実機は保留。汎用化候補は同一コマンドの起点比較、manifestとGit対照の2件。公式資料は [Integrate with External Tools via Tasks](https://code.visualstudio.com/docs/debugtest/tasks)。
