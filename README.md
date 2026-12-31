# RWD Drift Lab

Tools for rear-wheel-drive RC drifting.

## AArmSim

A 3D simulator for rear A-arm suspension. It shows how camber, toe, and caster change through suspension travel, and can display the roll center depending on the settings. Dimensions and tire contact are modeled in simplified form.

The baseline geometry is based on my own setup. Use the readings to compare trends, not as exact values.

- [Open in browser](https://ryu-sukke.github.io/rwd-drift-lab/AArmSim/AArmSim.html)
- Press Save to keep the current setup with a name and notes, then load, overwrite, or delete it under "Saved setups". Setups are stored in your browser.
- To link to a specific setup, add slider values to the URL, such as `AArmSim.html?toeHeight=4&toeRodLength=37.2`. Names work as in AckermannSim below; saved settings aren't loaded or overwritten.
- To run locally, download the whole repository (the simulator also uses shared files in the root folder) and open [AArmSim.html](AArmSim/AArmSim.html). Three.js is bundled, so no external CDN is needed.
- On a smartphone, open the hosted page and add it to your home screen from the browser menu. The hosted page does not support offline launch.

Bundled library: [Three.js license](AArmSim/THREE-LICENSE.txt)

## AckermannSim

A 3D simulator for front slide-rack steering and suspension. Change steering input and ride height to see the camber, steering angle, and caster on each side. You can adjust tie rod and suspension mount dimensions, run automatic steering and bump cycles, and view an approximate Ackermann curve. The geometry is simplified.

The baseline geometry is based on my own setup. Use the readings to compare trends, not as exact values.

- [Open in browser](https://ryu-sukke.github.io/rwd-drift-lab/AckermanSim/AckermanSim.html)
- Press Save to keep the current setup with a name and notes, then load, overwrite, or delete it under "Saved setups". Setups are stored in your browser.
- To link to a specific setup, add slider values to the URL, such as `AckermanSim.html?graph=1&toeHeight=4&toeRodLength=37.84`. Names are slider IDs; drop `left`/`right` to set both sides. `graph=1` shows the Ackermann graph, and `view=top` or `view=rear` picks the view (also in AArmSim). Saved settings aren't loaded or overwritten.
- To run locally, download the whole repository (the simulator also uses shared files in the root folder) and open [AckermanSim.html](AckermanSim/AckermanSim.html). Three.js is bundled, so no external CDN is needed.
- On a smartphone, open the hosted page and add it to your home screen from the browser menu. The hosted page does not support offline launch.

Bundled library: [Three.js license](AckermanSim/THREE-LICENSE.txt)

---

# RWD Drift Lab

RC二駆ドリフト向けのツール置き場です。

## AArmSim

リアAアーム式サスペンションの動きを3Dで確認するシミュレーターです。ストロークに応じたキャンバー・トー・キャスターを表示し、設定に応じてロールセンターも確認できます。寸法やタイヤ接地は簡略モデルです。

※ 基準ジオメトリ―はわたし個人向けとなっています
※ 絶対的な数値は信用しないでください（傾向を予測できる程度です）

- [ブラウザーで開く](https://ryu-sukke.github.io/rwd-drift-lab/AArmSim/AArmSim.html)
- 「保存」で今の設定に名前とメモを付けて残せます。「保存した設定」から読込・上書き・削除ができます。保存先はお使いのブラウザーです。
- `AArmSim.html?toeHeight=4&toeRodLength=37.2` のようにURLへスライダーの値を付けると、その設定で開けます。名前の付け方は下のAckermannSimと同じです。保存した設定は読み込まず、上書きもしません。
- ローカルでは、リポジトリ全体を取得し（ルートの共通ファイルも使います）、[AArmSim.html](AArmSim/AArmSim.html) を開きます。Three.jsは同梱されているため、外部CDNは不要です。
- スマホでは公開ページを開き、ブラウザーのメニューからホーム画面に追加できます。公開ページのオフライン起動には対応していません。

同梱ライブラリ: [Three.jsのライセンス](AArmSim/THREE-LICENSE.txt)

## AckermannSim

フロントのスライドラック式ステアリングとサスペンションの動きを3Dで確認するシミュレーターです。操舵量や車高を変えながら、左右のキャンバー・アングル・キャスターを確認できます。タイロッドやサスマウントの寸法調整、自動操舵・自動バンプ、簡易アッカーマン表示に対応しています。ジオメトリは簡略モデルです。

※ 基準ジオメトリ―はわたし個人向けとなっています
※ 絶対的な数値は信用しないでください（傾向を予測できる程度です）

- [ブラウザーで開く](https://ryu-sukke.github.io/rwd-drift-lab/AckermanSim/AckermanSim.html)
- 「保存」で今の設定に名前とメモを付けて残せます。「保存した設定」から読込・上書き・削除ができます。保存先はお使いのブラウザーです。
- `AckermanSim.html?graph=1&toeHeight=4&toeRodLength=37.84` のようにURLへスライダーの値を付けると、その設定で開けます。名前はスライダーのIDで、`left`/`right` を省くと左右両方に反映されます。`graph=1` でアッカーマンのグラフを表示し、`view=top`（上面）や `view=rear`（後面）で視点を選べます（AArmSimも同じです）。保存した設定は読み込まず、上書きもしません。
- ローカルでは、リポジトリ全体を取得し（ルートの共通ファイルも使います）、[AckermanSim.html](AckermanSim/AckermanSim.html) を開きます。Three.jsは同梱されているため、外部CDNは不要です。
- スマホでは公開ページを開き、ブラウザーのメニューからホーム画面に追加できます。公開ページのオフライン起動には対応していません。

同梱ライブラリ: [Three.jsのライセンス](AckermanSim/THREE-LICENSE.txt)
