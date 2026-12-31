const ACKERMANN_LABELS = (() => {
  const translations = {
    pageTitle: [
      "ラジドリのアッカーマン調整 3Dシミュレーター | AckermannSim",
      "RC Drift Ackermann Steering Simulator | AckermannSim",
    ],
    scene: [
      "左右のフロントアーム、タイロッド、ナックルの3D機構図",
      "3D front arms, tie rods, and knuckles",
    ],
    toeHistory: ["操舵とトー差分のグラフ", "Steering vs. toe graph"],
    toeHistoryTitle: [
      "操舵 (mm) × トー差分 (°)",
      "Steering (mm) × Toe diff. (°)",
    ],
    toeHistoryAxes: [
      "横軸は操舵量 mm、縦軸は左右トー角の合計 度",
      "X: steering travel (mm). Y: left plus right toe (degrees).",
    ],
    resizeGraph: ["グラフのサイズを変更", "Resize graph"],
    clear: ["クリア", "Clear"],
    preparing: ["3D描画を準備中", "Preparing 3D view"],
    toeUnreachable: [
      "この設定ではトーロッドが取付点に届きません",
      "Tie rod can't reach its mount.",
    ],
    knuckleSpacing: ["ナックル間", "Knuckle spacing"],
    rollCenterHeight: ["ロールセンター高", "Roll center ht."],
    rollCenter: ["ロールセンター", "Roll center"],
    ackermann: ["アッカーマン（簡易）", "Ackermann (approx.)"],
    sceneHeight: ["描画領域の高さ", "3D view height"],
    leftRideHeight: ["左車高", "Left height"],
    rightRideHeight: ["右車高", "Right height"],
    leftAngles: ["左ナックルの角度", "Left knuckle angles"],
    rightAngles: ["右ナックルの角度", "Right knuckle angles"],
    camber: ["キャンバー", "Camber"],
    angle: ["アングル", "Angle"],
    caster: ["キャスター", "Caster"],
    leftCamber: ["左キャンバー", "Left camber"],
    rightCamber: ["右キャンバー", "Right camber"],
    leftAngle: ["左アングル（正はトーイン）", "Left angle (+ = toe-in)"],
    rightAngle: ["右アングル（正はトーイン）", "Right angle (+ = toe-in)"],
    leftCaster: [
      "左キャスター（正は上側が後方）",
      "Left caster (positive: top tilts back)",
    ],
    rightCaster: [
      "右キャスター（正は上側が後方）",
      "Right caster (positive: top tilts back)",
    ],
    linkRideHeight: ["左右の車高を連結", "Link ride heights"],
    viewControls: ["視点と動作", "View and motion"],
    oblique: ["斜め", "Angled"],
    top: ["上面", "Top"],
    rear: ["後面", "Rear"],
    autoBump: ["自動バンプ", "Auto bump"],
    autoSteering: ["自動操舵", "Auto steer"],
    steering: ["操舵", "Steering"],
    stop: ["停止", "Stop"],
    adjustments: ["調整", "Adjustments"],
    tieRod: ["タイロッド", "Tie rod"],
    mounts: ["サスマウント", "Susp. mounts"],
    upperMounts: ["アッパーマウント", "Upper mounts"],
    arms: ["アーム", "Arms"],
    knuckles: ["ナックル", "Knuckles"],
    leftToeHeight: ["左起点高さ", "L inner height"],
    rightToeHeight: ["右起点高さ", "R inner height"],
    leftToeProjection: ["左起点突き出し", "L inner extension"],
    rightToeProjection: ["右起点突き出し", "R inner extension"],
    leftToeLength: ["左長さ", "L rod length"],
    rightToeLength: ["右長さ", "R rod length"],
    frontLowerWidth: ["前幅", "Front width"],
    rearLowerWidth: ["後幅", "Rear width"],
    leftFrontHeight: ["左前高さ", "L front height"],
    rightFrontHeight: ["右前高さ", "R front height"],
    leftRearHeight: ["左後高さ", "L rear height"],
    rightRearHeight: ["右後高さ", "R rear height"],
    leftUpperMountWidth: ["左幅", "L mount width"],
    rightUpperMountWidth: ["右幅", "R mount width"],
    leftUpperMountHeight: ["左高さ調整", "L height offset"],
    rightUpperMountHeight: ["右高さ調整", "R height offset"],
    leftUpperLength: ["左アッパー長さ", "L upper length"],
    rightUpperLength: ["右アッパー長さ", "R upper length"],
    leftUpperOffset: ["左アッパー前後", "L upper fore/aft"],
    rightUpperOffset: ["右アッパー前後", "R upper fore/aft"],
    leftLowerLength: ["左ロア長さ", "L lower length"],
    rightLowerLength: ["右ロア長さ", "R lower length"],
    leftLowerOffset: ["左ロア前後", "L lower fore/aft"],
    rightLowerOffset: ["右ロア前後", "R lower fore/aft"],
    leftUpperHeight: ["左アッパー高さ", "L upper height"],
    rightUpperHeight: ["右アッパー高さ", "R upper height"],
    leftKnuckleUpperOffset: ["左アッパーオフセット", "L upper offset"],
    rightKnuckleUpperOffset: ["右アッパーオフセット", "R upper offset"],
    leftLowerHeight: ["左ロア高さ", "L lower height"],
    rightLowerHeight: ["右ロア高さ", "R lower height"],
    leftKnuckleLowerOffset: ["左ロアオフセット", "L lower offset"],
    rightKnuckleLowerOffset: ["右ロアオフセット", "R lower offset"],
    leftKnuckleToeHeight: ["左トー高さ", "L toe height"],
    rightKnuckleToeHeight: ["右トー高さ", "R toe height"],
    leftKnuckleToeProjection: ["左トー突き出し", "L toe extension"],
    rightKnuckleToeProjection: ["右トー突き出し", "R toe extension"],
    leftKnuckleToeOffset: ["左トーオフセット", "L toe offset"],
    rightKnuckleToeOffset: ["右トーオフセット", "R toe offset"],
    reset: ["リセット", "Reset"],
    save: ["保存", "Save"],
    initialize: ["初期化", "Restore defaults"],
    cannotAssemble: [
      "この設定と車高ではアームを組み付けられません",
      "Arms won't fit with this setup and ride height.",
    ],
    rideHeightUnreachable: [
      "この設定では指定の車高に届きません",
      "Ride height is out of range for this setup.",
    ],
    travelLimited: [
      "アームが届く範囲までストロークを制限しています",
      "Travel limited by arm reach.",
    ],
    linkPair: ["「{left}」と「{right}」を連結", "Link {left} and {right}"],
    saved: ["保存しました", "Saved"],
    saveFailed: ["保存できませんでした", "Save failed"],
    savedSetups: ["保存した設定", "Saved setups"],
    saveSetupTitle: ["設定を保存", "Save setup"],
    setupName: ["名前（空欄なら日時）", "Name (date and time if blank)"],
    setupMemo: ["メモ", "Notes"],
    cancel: ["キャンセル", "Cancel"],
    setupColumn: ["名前・メモ", "Name and notes"],
    savedAtColumn: ["保存日時", "Saved on"],
    actionsColumn: ["操作", "Actions"],
    loadSetup: ["読込", "Load"],
    overwriteSetup: ["上書き", "Overwrite"],
    deleteSetup: ["削除", "Delete"],
    noSavedSetups: ["保存した設定はまだありません", "No saved setups yet."],
    previousSetup: ["以前に保存した設定", "Previously saved setup"],
    confirmOverwrite: [
      "「{name}」を今の設定で上書きしますか？",
      "Overwrite “{name}” with the current settings?",
    ],
    confirmDelete: ["「{name}」を削除しますか？", "Delete “{name}”?"],
    loaded: ["読み込みました", "Loaded"],
    overwritten: ["上書きしました", "Overwritten"],
    deleted: ["削除しました", "Deleted"],
    threeUnavailable: [
      "Three.jsを読み込めません。ネット接続を確認してください。",
      "Three.js failed to load. Check your connection.",
    ],
    webglUnavailable: [
      "3D描画を開始できません。WebGLが有効なブラウザーで開いてください。",
      "3D view failed. Use a WebGL-enabled browser.",
    ],
  };
  const isJapanese = /^ja(?:-|$)/i.test(navigator.language);
  const labels = Object.freeze(
    Object.fromEntries(
      Object.entries(translations).map(([key, values]) => [
        key,
        values[isJapanese ? 0 : 1],
      ]),
    ),
  );

  document.documentElement.lang = isJapanese ? "ja" : "en";
  document.title = labels.pageTitle;
  document.getElementById("labLink").href = isJapanese
    ? "../index.html"
    : "../index_en.html";
  for (const element of document.querySelectorAll("[data-label]")) {
    element.prepend(
      labels[element.dataset.label] + (element.childElementCount ? " " : ""),
    );
  }
  for (const [attribute, selector, key] of [
    ["aria-label", "[data-label-aria]", "labelAria"],
    ["title", "[data-label-title]", "labelTitle"],
  ]) {
    for (const element of document.querySelectorAll(selector)) {
      element.setAttribute(attribute, labels[element.dataset[key]]);
    }
  }
  return labels;
})();
