# VPL-006 合成サンプルのデバッグと回帰

Node.js 24.22.3／Work Cloud。合計が5になる2行を与え、故障モードだけが配列の先頭を飛ばす。正常5、故障3と終了1、異常型TypeErrorと終了1を回帰で識別する。ソースは [合成デモ](../../fixtures/phase2/debug-demo.js) と [集計関数](../../fixtures/phase2/format.js)。

## 再現
1. `node fixtures/phase2/debug-demo.js faulty` で合計3を確認する。
2. VS Codeの Run and Debug から「VPL: 削れた1行を追う」を選ぶ。デモ側の `totalQuantities` 呼出行にブレークポイントを置く。
3. Watchに `rows.length` と `selected.length` を追加し、2と1を確認する。Step Intoで関数へ入り、Call Stackの呼出元、Debug Consoleから `selected` を観察する。
4. 「VPL: 入力例外を追う」の例外経路も確認する。正常な経路では2行すべてを渡す。演習では故障経路の入力を修正し、期待が3を識別する試験も演習版の契約に合わせて更新する。
5. リポジトリの基準回帰は `node --test fixtures/phase2/debug-demo.test.js`。

CLIログ、組込みNode inspector、AIによる原因説明はWork Cloudで確認。VS CodeのGUI、人間の自然な手順との所要比較は未実施。AI案の `rows.slice(1)` を `rows` に変える試験は隔離コピーで確認し、公開演習の故障モードは保持する。共通化候補は正常・故障・例外モードを持つサンプルと、呼出元・入力長・出口の3点観測。
