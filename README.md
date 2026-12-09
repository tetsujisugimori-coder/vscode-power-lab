# vscode-power-lab

Visual Studio Codeの活用研究室です。Agents windowを重点に、エディター、設定、ターミナル、Git、AIとの協働を実際の開発作業で比較します。操作効率、再現性、権限、差分確認、中断後の復帰を評価します。

## 第1次研究

| 入口 | 内容 |
| --- | --- |
| [研究運用・共通様式](docs/method.md) | 採番、状態、操作・比較の記録、PR管理 |
| [VS Code標準機能](docs/vscode-inventory.md) | 20分野の棚卸しと基本操作 |
| [研究001](docs/research/001-agents-window.md) | Agents windowの提供条件、実操作と未実施 |
| [研究002](docs/research/002-standard-workflows.md) | 同じ作業を複数経路で比較 |
| [研究003](docs/research/003-cli-and-git.md) | 統合端末、Git worktree、AI接続 |
| [ギャラリア確認票](docs/galleria.md) | Windows開発環境を読み取る手順 |
| [研究成果台帳](registry/research.json) / [教材候補](registry/education.json) | 状態と根拠、教材制作先 |
| [次期ロードマップ](docs/roadmap.md) | 構想評価と第2次の着手順 |
| [工程ログ](docs/log.md) | 版、証拠、再開点 |

[基本方針 #1](https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/1) · [第1次研究 #2](https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2)

## サンプルを動かす

VS Codeで [fixtures/sample](fixtures/sample/) をフォルダーとして開きます。Node.jsがPATHにある場合は、統合ターミナルで `node sample.js` を実行すると `ready=2` が出ます。Tasksから `Lab: Run sample` を選んでも同じ出力です。デバッグは `Lab: Debug sample` を選び、`sample.js` の5行目にブレークポイントを置きます。フォルダーの内容を自分で確認してからWorkspace Trustを判断してください。

Git worktreeを試す場合はサンプルを一時フォルダーへコピーし、そのコピーで新規Gitリポジトリを作ります。手順は[研究003](docs/research/003-cli-and-git.md)にあります。台帳の検証にはPython 3.10以上を使用します。

```text
python tools/check_registry.py
python -m unittest discover -s tools
```

教材の題材と実験結果を、AI活用・関連技術を扱う [Gemini-toranomaki](https://github.com/tetsujisugimori-coder/Gemini-toranomaki) と、プログラミング・開発環境の実践を扱う [programming-learning-lab](https://github.com/tetsujisugimori-coder/programming-learning-lab) に供給します。教材制作先は題材ごとに提案します。

## 第2次研究・ポータル試作

[研究ポータル](portal/index.html)は、展開した `portal/START-PORTAL.cmd` または `portal/index.html` から閲覧できます。表示・検索・模擬操作はブラウザーだけで動きます。リポジトリでは [研究成果](registry/research.json)・[教材候補](registry/education.json)・[ポータル記事データ](registry/portal.json)を管理します。記事データの更新後は `python tools/portal_data.py` でオフライン用データを更新します。

所有者承認の研究範囲は、従来のVS Code、Agents window、AI並列開発、デバッグ、拡張、横断比較、教材への題材供給です。Codex Cloud LabとHachibei Labを加えた [横断研究の役割表](docs/related-research.md) を参照してください。Gemini-toranomakiには他社AIや関連技術の教材候補も供給します。

[第2次研究成果・工程ログ](docs/phase2-report.md) · [ギャラリア実機の再開手順](docs/research/008-galleria-agents.md) · [ロードマップ](docs/roadmap.md) · [研究管理Issue #2](https://github.com/tetsujisugimori-coder/vscode-power-lab/issues/2)

ローカル検査は `python tools/phase2_lab.py run-all`。Playwright導入済み環境では `python tools/portal_browser.py --engine chromium` と `python tools/portal_browser.py --engine webkit` でPC・携帯幅とfile起動を確認できます。GitHub上のHTML表示や公開デプロイに依存しません。
