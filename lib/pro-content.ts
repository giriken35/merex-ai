export interface ProPreset {
  id: string;
  name: string;
  sourceTitle: string;
  colorSize: string;
  highlights: string;
  tone: string;
  costCny: number;
  shippingJpy: number;
  category: string;
}

export interface ProReplyTemplate {
  scene: string;
  title: string;
  body: string;
}

export interface ProToolkitData {
  presets: ProPreset[];
  ngChecklist: {
    category: string;
    ngWords: string;
    safeAlternative: string;
    reason: string;
  }[];
  algorithmGuide: {
    title: string;
    timing: string;
    detail: string;
  }[];
  replyTemplates: ProReplyTemplate[];
}

export interface ProGenerateInput {
  sourceTitle: string;
  colorSize?: string;
  highlights?: string;
  targetVibe?: string;
  platform?: "mercari" | "shops";
  costCny?: number;
  exchangeRate?: number;
  shippingJpy?: number;
  desiredProfitRate?: number;
  includeBulkDiscount?: boolean;
  includeFastShipping?: boolean;
  includeFollowDiscount?: boolean;
}

export interface ProGenerateResult {
  titles: {
    label: string;
    strategy: string;
    text: string;
    length: number;
  }[];
  description: string;
  pricing: {
    costJpy: number;
    shippingJpy: number;
    recommendedPrice: number;
    mercariFee: number;
    estimatedProfit: number;
    profitMarginPct: number;
    negotiationFloorPrice: number;
    breakEvenPrice: number;
  };
  ngWarnings: string[];
  shopsCsvHeader: string;
  shopsCsvRow: string;
  markdownSheet: string;
}

export const PRO_PRESETS: ProPreset[] = [
  {
    id: "charger-gan",
    name: "65W GaN 3ポート急速充電器 (折りたたみプラグ・PD対応)",
    sourceTitle:
      "65W GaN USB-C Wall Charger 3-Port Fast PD Adapter Foldable Plug for MacBook Laptop Tablet Smartphone",
    colorSize: "マットブラック / USB-C×2・USB-A×1・折りたたみ式",
    highlights:
      "次世代GaN採用で超小型軽量、ノートPCとスマホを3台同時急速充電、折りたたみプラグで出張や旅行ポーチにすっきり収納、過電流保護設計",
    tone: "ガジェット・スペック重視",
    costCny: 46,
    shippingJpy: 210,
    category: "スマホ・タブレット・パソコン > スマートフォン・携帯電話 > スマホアクセサリー",
  },
  {
    id: "lamp-mushroom",
    name: "韓国風 充電式テーブルランプ (コードレス3段階調光・間接照明)",
    sourceTitle:
      "Cordless Touch Table Lamp Mushroom Bedside Night Light 3-Color Dimming Minimalist Cafe Desk Decor",
    colorSize: "ミルキーホワイト / 高さ約22cm・USB充電式",
    highlights:
      "タッチセンサーで電球色・温白色・昼白色の3段階調光、コードレス設計でベッドサイドやカフェ風デスクに自在配置、SNS映えする韓国インテリア照明",
    tone: "レディース・大人可愛い",
    costCny: 34,
    shippingJpy: 450,
    category: "家具・インテリア > ライト・照明 > テーブルライト・デスクライト",
  },
  {
    id: "pouch-travel",
    name: "大容量 180度ガバッと開くトラベル化粧ポーチ (撥水・仕切り付)",
    sourceTitle:
      "Large Capacity Wide Open Cosmetic Travel Organizer Bag Waterproof Soft Vegan Makeup Pouch with Dividers",
    colorSize: "くすみクリームベージュ / 約23cm × 12cm × 12cm",
    highlights:
      "180度フルオープンで中身が一目瞭然、化粧水ボトルも立てて入る大容量設計、汚れをサッと拭ける撥水フェイクレザー、旅行やジム用ポーチに大活躍",
    tone: "レディース・大人可愛い",
    costCny: 28,
    shippingJpy: 210,
    category: "ファッション > レディース > バッグ > ポーチ",
  },
  {
    id: "tracker-gps",
    name: "超小型 紛失防止スマートトラッカー (Bluetooth / 鍵・財布タグ)",
    sourceTitle:
      "Mini Smart GPS Tracker Wireless Bluetooth Anti-Lost Locator Key Finder for Luggage Wallet Pet Kid",
    colorSize: "マットホワイト / 電池内蔵・予備電池1個付属",
    highlights:
      "財布や鍵・スーツケースの紛失防止、スマホからワンタッチで呼び出し音を鳴らせる、薄型軽量でかさばらない、初回ペアリングも簡単",
    tone: "即決促し・スピード重視",
    costCny: 18,
    shippingJpy: 210,
    category: "スマホ・タブレット・パソコン > スマートフォン・携帯電話 > スマホアクセサリー",
  },
  {
    id: "camp-lantern",
    name: "充電式 LEDレトロキャンプランタン (無段階調光・防水IPX4)",
    sourceTitle:
      "Retro Rechargeable LED Camping Lantern Stepless Dimming Waterproof Outdoor Tent Light Type-C Emergency",
    colorSize: "アンティークオリーブ / Type-C充電式・約240g",
    highlights:
      "暖色から白色まで無段階調光、満充電で最大12時間連続点灯、防滴仕様でキャンプやベランピングに活躍、停電時の防災ライトにも安心",
    tone: "ガジェット・スペック重視",
    costCny: 35,
    shippingJpy: 520,
    category: "アウトドア・釣り・旅行用品 > アウトドア > ライト・ランタン",
  },
  {
    id: "pet-brush",
    name: "ワンプッシュ抜け毛除去 ペット用スリッカーブラシ (犬・猫兼用)",
    sourceTitle:
      "Self Cleaning Slicker Brush for Dogs Cats One-Click Grooming Comb Gentle Pet Hair Remover Massager",
    colorSize: "パステルミント / ステンレス丸先ピン",
    highlights:
      "背面のワンプッシュボタンで絡んだ抜け毛が一瞬で取れる、皮膚を傷つけにくい丸先保護ピン採用、換毛期のブラッシング時間を大幅短縮、水洗いOK",
    tone: "万人受け・清潔感（標準）",
    costCny: 16,
    shippingJpy: 210,
    category: "ペット用品 > 猫用品 > お手入れ・トリミング用品",
  },
];

export const PRO_TOOLKIT: ProToolkitData = {
  presets: PRO_PRESETS,
  ngChecklist: [
    {
      category: "商標・ブランド名無断記載",
      ngWords: "AirTag / Apple純正 / 正規品風 / 〇〇風（ハイブランド名）",
      safeAlternative: "スマートトラッカー / 互換品 / 海外セレクト / トレンドデザイン",
      reason:
        "商標権侵害・検索スパム判定で商品削除や24時間利用制限の原因になるため、純正・ブランド名は一切使わないのが鉄則です。",
    },
    {
      category: "薬機法・効能断定表現",
      ngWords: "肩こりが治る / 痩せる / シミが消える / 医療用レベル",
      safeAlternative: "リラックスタイムに / スッキリ見えシルエット / 日常ケアに",
      reason:
        "美容・健康雑貨で身体的効能を断定すると自動監視フィルターに検知され、出品取り消し対象になります。",
    },
    {
      category: "無在庫・取り寄せを示唆する文言",
      ngWords: "海外倉庫から直送 / 到着まで2〜3週間 / 注文後に仕入れ",
      safeAlternative: "手元在庫あり / 国内から24時間以内に匿名発送 / 検品済み即納",
      reason:
        "メルカリ規約では手元にない商品の出品が禁止されています。必ず国内検品済み・即時発送できる体制で記載してください。",
    },
    {
      category: "PSE・技適マーク未確認ガジェット表現",
      ngWords: "コンセント直挿しACアダプタ（PSE未記載） / 技適なし無線機",
      safeAlternative: "USB給電式（DC5V） / 適合確認済み仕様のみ取り扱い",
      reason:
        "モバイルバッテリーやACアダプタ等はPSEマーク写真掲載が必須です。USB給電アクセサリー中心に選定すると審査リスクを抑えられます。",
    },
  ],
  algorithmGuide: [
    {
      title: "黄金の出品時間帯（ターゲット別）",
      timing: "レディース・雑貨: 21:00〜23:00 / ガジェット・ビジネス: 12:00〜13:00・22:00〜24:00",
      detail:
        "購入者がスマホを開いて検索する直前に新規出品すると、新着上位でインプレッションが一気に伸びます。週末は金曜夜と日曜20時台が最優先です。",
    },
    {
      title: "100円値下げによる検索上位再浮上テクニック",
      timing: "出品から24時間後・いいねが3件以上ついたタイミング",
      detail:
        "メルカリは100円以上の値下げで検索結果の上位に再浮上し、いいねユーザーへ通知が飛びます。あらかじめ想定売価より200〜300円高く初期出品するのがプロの基本設計です。",
    },
    {
      title: "1枚目サムネイルと40文字タイトルの相乗効果",
      timing: "タイトル先頭14文字がスマホ検索一覧での勝負領域",
      detail:
        "スマホの検索結果一覧ではタイトル先頭13〜15文字しか表示されません。【新品・即納】の直後に最も検索ボリュームが大きい主要名詞を配置してください。",
    },
  ],
  replyTemplates: [
    {
      scene: "値下げ交渉への切り返し",
      title: "利益を守りつつ即決を促す返信",
      body: "コメントありがとうございます！すでに送料・手数料込みのギリギリ価格で設定しておりますが、本日中に即決いただけるようでしたらお気持ち程度【100円引き】まで対応可能です。よろしければ価格変更いたしますのでお知らせください✨",
    },
    {
      scene: "購入後のお礼メッセージ",
      title: "高評価率を高める安心挨拶",
      body: "この度はご購入いただきありがとうございます！お取引終了まで丁寧に対応させていただきます。商品は検品・防水梱包のうえ、原則24時間以内に匿名配送にて発送予定です。発送完了しましたら改めてご連絡いたしますので、今しばらくお待ちくださいませ。",
    },
    {
      scene: "海外製品特有の初期不良クレーム対応",
      title: "低評価を回避する誠実リカバリー",
      body: "この度は商品に不備があり、ご不便をおかけしてしまい誠に申し訳ございません。すぐに新しい検品済み商品との交換、またはキャンセル返金にて責任を持って対応させていただきます。大変お手数ですが、受取評価は押さずにこのままメッセージにてご希望をお知らせいただけますでしょうか。",
    },
  ],
};

function detectNgWords(text: string): string[] {
  const checks: { pattern: RegExp; warning: string }[] = [
    {
      pattern: /AirTag|純正|正規品|ヴィトン|シャネル|エルメス|グッチ|ディオール/i,
      warning: "商標・ブランド関連語が含まれています（検索スパム・削除リスク回避のため互換・一般名称へ置換推奨）",
    },
    {
      pattern: /治る|痩せる|消える|医療|治療|疲労回復/i,
      warning: "薬機法に抵触しうる効能表現が含まれています（日常使い・快適サポート等の表現へ調整推奨）",
    },
    {
      pattern: /取り寄せ|直送|2週間|3週間|無在庫/i,
      warning: "無在庫転売を疑われる表現が含まれています（手元在庫・国内発送である旨を明記してください）",
    },
  ];
  return checks.filter((c) => c.pattern.test(text)).map((c) => c.warning);
}

function csvCell(value: string): string {
  const escaped = value.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function generateProListing(input: ProGenerateInput): ProGenerateResult {
  const sourceTitle = (input.sourceTitle || "").trim();
  const colorSize = (input.colorSize || "").trim();
  const highlights = (input.highlights || "").trim();
  const targetVibe = input.targetVibe || "万人受け・清潔感（標準）";
  const platform = input.platform === "shops" ? "shops" : "mercari";
  const includeBulkDiscount = input.includeBulkDiscount !== false;
  const includeFastShipping = input.includeFastShipping !== false;
  const includeFollowDiscount = Boolean(input.includeFollowDiscount);

  const costCny = Number.isFinite(Number(input.costCny)) ? Math.max(1, Number(input.costCny)) : 30;
  const exchangeRate = Number.isFinite(Number(input.exchangeRate))
    ? Math.max(10, Number(input.exchangeRate))
    : 22;
  const shippingJpy = Number.isFinite(Number(input.shippingJpy))
    ? Math.max(0, Number(input.shippingJpy))
    : 210;
  const desiredProfitRate = Number.isFinite(Number(input.desiredProfitRate))
    ? Math.min(70, Math.max(15, Number(input.desiredProfitRate)))
    : 40;

  const rawText = `${sourceTitle} ${highlights} ${colorSize}`;
  const isTracker = /Tracker|GPS|紛失|トラッカー|Key Finder/i.test(rawText);
  const isPhone = /iPhone|Phone|Watch|充電|AirPods|MagSafe|GaN|Charger|PD/i.test(rawText);
  const isVase = /Vase|花瓶|インテリア|Nordic|アクリル|フラワーベース|Lamp|ランプ|照明/i.test(rawText);
  const isBag = /Bag|財布|ポーチ|ショルダー|Leather|Purse|Cosmetic|Makeup|化粧/i.test(rawText);
  const isLantern = /Lantern|ランタン|Camp|キャンプ|アウトドア|Tent/i.test(rawText);
  const isPet = /Pet|Dog|Cat|ペット|ブラシ|猫|犬|抜け毛/i.test(rawText);

  let coreNoun = "";
  let seoTitle = "";
  let ctrTitle = "";
  let shopsTitle = "";
  let specList = "";
  let baseTags = "";

  if (isTracker) {
    coreNoun = "スマートトラッカー 紛失防止タグ";
    seoTitle = "【新品・即納】超小型 スマートトラッカー 紛失防止タグ 鍵 財布 Bluetooth";
    ctrTitle = "★残りわずか★紛失防止スマートタグ 鍵・財布・旅行バッグに 電池付 即日発送";
    shopsTitle = "超小型 紛失防止スマートトラッカー Bluetooth対応 鍵・財布・ペット用 電池付";
    specList = `◆商品仕様\n・カラー/仕様: ${colorSize || "マットホワイト / 電池内蔵・予備1個付属"}\n・対応OS: iOS / Android両対応\n・主要機能: スマホ呼び出しアラーム、Bluetooth測位、置き忘れ通知\n・付属品: トラッカー本体、内蔵電池、日本語簡易操作ガイド`;
    baseTags = "#スマートトラッカー #紛失防止タグ #忘れ物防止 #キーファインダー #旅行グッズ #防犯アイテム #便利グッズ";
  } else if (isPhone) {
    coreNoun = "3in1 ワイヤレス充電器 MagSafe対応";
    seoTitle = "【新品・最速発送】3in1 ワイヤレス充電器 急速 折りたたみ MagSafe 置くだけ";
    ctrTitle = "★3台同時充電★折りたたみ 3in1 ワイヤレス充電器 MagSafe対応 Type-C付";
    shopsTitle = "3in1 折りたたみワイヤレス充電器 MagSafe対応 急速充電スタンド Type-Cケーブル付";
    specList = `◆商品仕様\n・対応機種: iPhone 12〜16各シリーズ、Apple Watch、ワイヤレス充電対応イヤホン\n・カラー/仕様: ${colorSize || "ブラック / Type-C急速充電ケーブル付き"}\n・出力仕様: 最大15W急速充電 / スタンド＆フラット2WAY対応\n・付属品: 充電スタンド本体、Type-Cケーブル、簡易マニュアル`;
    baseTags = "#ワイヤレス充電器 #MagSafe対応 #3in1充電器 #急速充電 #デスク周り #ガジェット #iPhoneアクセサリー";
  } else if (isVase) {
    coreNoun = "北欧風 アクリル ウェーブ花瓶";
    seoTitle = "【新品・即納】北欧風 アクリル ウェーブ花瓶 オーロラ 韓国インテリア 映え";
    ctrTitle = "★SNS話題★オーロラ ウェーブ花瓶 割れないアクリル 韓国インテリア 部屋映え";
    shopsTitle = "北欧風ウェーブ アクリルフラワーベース クリアオーロラ 生花・ドライフラワー両用";
    specList = `◆商品仕様\n・サイズ/カラー: ${colorSize || "クリアオーロラ / 約20cm × 15cm"}\n・素材: 高透明・耐衝撃アクリル（ガラスのように割れにくく安心）\n・用途: 生花、ドライフラワー、アーティフィシャルフラワー、ルームオブジェ\n・特徴: 光の当たり方でオーロラ色に表情が変わる立体ウェーブ設計`;
    baseTags = "#フラワーベース #アクリル花瓶 #韓国インテリア #北欧インテリア #オーロラ雑貨 #カフェ風インテリア #ルームデコ";
  } else if (isBag) {
    coreNoun = "2WAY スマホショルダー ポーチ";
    seoTitle = "【大人気・高見え】スマホショルダー スマホポーチ 2WAY 軽量 斜め掛け ミニバッグ";
    ctrTitle = "★高見え軽量★本革調 2WAYスマホショルダー カード収納付 撥水 お出かけポーチ";
    shopsTitle = "本革調 2WAYスマホショルダーポーチ 撥水PUレザー カード収納付 長さ調節可能";
    specList = `◆商品仕様\n・カラー/サイズ: ${colorSize || "上品グレージュ / 約18cm × 11cm"}\n・素材: 撥水・高耐久PUレザー（しっとり高見え質感）\n・収納構造: スマホ専用ポケット×1、カードスロット×3、ファスナーポケット×1\n・ストラップ: 長さ調節・取り外し可能（肩掛け・斜め掛け両対応）`;
    baseTags = "#スマホショルダー #スマホポーチ #ミニショルダー #お財布ショルダー #レディースバッグ #プチプラ高見え #大人可愛い";
  } else if (isLantern) {
    coreNoun = "充電式 LEDレトロキャンプランタン";
    seoTitle = "【新品・防水】LED キャンプランタン 充電式 レトロ 無段階調光 防災ライト";
    ctrTitle = "★無段階調光★レトロLEDランタン Type-C充電 防滴IPX4 キャンプ・防災兼用";
    shopsTitle = "充電式 LEDレトロキャンプランタン 無段階調光 防滴IPX4 Type-C充電式 防災兼用";
    specList = `◆商品仕様\n・カラー/仕様: ${colorSize || "アンティークオリーブ / Type-C充電式・約240g"}\n・調光モード: 暖色〜昼白色 無段階ダイヤル調光\n・防水性能: 生活防滴IPX4（アウトドア・ベランピング対応）\n・用途: テント内照明、テーブルライト、停電時の防災非常灯`;
    baseTags = "#キャンプランタン #LEDランタン #キャンプギア #アウトドア用品 #防災グッズ #ベランピング #ソロキャンプ";
  } else if (isPet) {
    coreNoun = "ワンプッシュ ペット用抜け毛ブラシ";
    seoTitle = "【新品・即納】ペットブラシ 抜け毛取り ワンプッシュ 犬 猫 スリッカーブラシ";
    ctrTitle = "★毛がごっそり★ワンプッシュ抜け毛ブラシ 犬猫兼用 丸先ピン 水洗いOK 即発送";
    shopsTitle = "ワンプッシュ抜け毛除去 ペット用スリッカーブラシ 犬・猫兼用 丸先保護ピン 水洗い可";
    specList = `◆商品仕様\n・カラー/仕様: ${colorSize || "パステルミント / ステンレス丸先ピン"}\n・対象: 長毛・短毛の犬・猫兼用\n・お手入れ機能: 背面ワンプッシュで絡んだ毛をまとめて押し出し可能\n・安全設計: 皮膚を傷つけにくい先端樹脂コーティングピン採用`;
    baseTags = "#ペットブラシ #抜け毛取り #猫ブラシ #犬ブラシ #換毛期対策 #グルーミング #ペット用品";
  } else {
    const cleanTitle = sourceTitle.replace(/https?:\/\/\S+/g, "").trim().slice(0, 20) || "海外セレクト雑貨";
    coreNoun = cleanTitle;
    seoTitle = `【新品・送料無料】${cleanTitle} 海外セレクト 高品質 人気`;
    ctrTitle = `★人気アイテム★${cleanTitle} 新品未使用 検品済 匿名配送`;
    shopsTitle = `${cleanTitle} 新品検品済み 海外インポートセレクト 送料無料`;
    specList = `◆商品仕様\n・カラー/サイズ: ${colorSize || "フリーサイズ / 商品画像参照"}\n・コンディション: 新品・未使用（国内検品済み）\n・配送方法: 安心の匿名配送・追跡番号あり`;
    baseTags = "#インポート雑貨 #海外セレクト #トレンドアイテム #新品未使用 #送料無料 #即購入OK";
  }

  // Tone-specific customization (targetVibe actually transforms greeting, emphasis, and hashtags)
  let openingGreeting = "";
  let toneHighlightLead = "";
  let toneTags = "";
  let tonePrefix = "";

  if (targetVibe === "レディース・大人可愛い") {
    openingGreeting =
      "ご覧いただきありがとうございます🌷\n毎日のコーデやお部屋時間がちょっと楽しくなるアイテムを丁寧に検品してお届けしています✨\n即購入大歓迎・深夜のご購入も大歓迎です♡";
    toneHighlightLead = "♥ ときめき＆おすすめポイント ♥";
    toneTags = "#大人可愛い #高見えアイテム #韓国トレンド #ギフトにもおすすめ #即購入歓迎";
    tonePrefix = "♡人気♡";
  } else if (targetVibe === "ガジェット・スペック重視") {
    openingGreeting =
      "ご覧いただきありがとうございます。\n機能性・実用性を重視して選定・国内検品済みのアイテムを出品しております。\n【新品・未使用・送料無料・匿名配送】コメントなしの即購入OKです。";
    toneHighlightLead = "■ 機能・スペック上の強み";
    toneTags = "#効率化グッズ #時短アイテム #デスク環境改善 #テレワーク #実用品";
    tonePrefix = "【高機能】";
  } else if (targetVibe === "即決促し・スピード重視") {
    openingGreeting =
      "＼ 数量限定・早い者勝ち！ ／\nご覧いただきありがとうございます✨\n人気商品のため在庫限りとなります。コメント不要・即購入いただいた方を最優先でお取引いたします！";
    toneHighlightLead = "⚡ 選ばれる理由・即買いポイント";
    toneTags = "#早い者勝ち #在庫限り #即日発送 #即購入OK #匿名配送";
    tonePrefix = "【即納】";
  } else {
    openingGreeting =
      "ご覧いただきありがとうございます！\n即購入大歓迎・深夜無言購入もOKです✨\n【新品未使用・送料無料・安心の匿名配送】";
    toneHighlightLead = "★ おすすめポイント";
    toneTags = "#新品未使用 #送料無料 #即購入OK #匿名配送 #検品済み";
    tonePrefix = "【新品】";
  }

  // Adjust CTR title subtly with tonePrefix if it fits cleanly
  if (tonePrefix && !ctrTitle.startsWith(tonePrefix) && !ctrTitle.startsWith("★")) {
    ctrTitle = `${tonePrefix}${ctrTitle}`;
  }

  const titles = [
    {
      label: "パターンA：検索SEO最大化",
      strategy: "先頭14文字にキラーワード＋主要検索名詞を集中配置",
      text: seoTitle.slice(0, 40),
      length: Math.min(40, seoTitle.length),
    },
    {
      label: "パターンB：クリック率・即決特化",
      strategy: `「${targetVibe}」向けに視覚フック記号とベネフィットを強調`,
      text: ctrTitle.slice(0, 40),
      length: Math.min(40, ctrTitle.length),
    },
    {
      label: "パターンC：メルカリShops整然表記",
      strategy: "ショップ検索・リピーター向けの信頼感あるカタログ表記",
      text: shopsTitle.slice(0, 40),
      length: Math.min(40, shopsTitle.length),
    },
  ];

  let extraOffer = "";
  if (includeBulkDiscount) {
    extraOffer +=
      "★おまとめ割実施中★\n2点以上のご購入で【100円〜200円お値引き】いたします。\n複数点ご希望の際は、ご購入前にコメント欄よりお知らせください✨\n\n";
  }
  if (includeFollowDiscount) {
    extraOffer +=
      "★フォロー割 50円OFF★\nアカウントをフォローのうえ「フォロー割希望」とコメントいただければ50円お値引きいたします！\n\n";
  }
  if (includeFastShipping) {
    extraOffer +=
      "★スピード発送・丁寧梱包★\n原則24時間以内のスピード発送を徹底しております。\n雨濡れ防止のOPP袋＋緩衝材で丁寧に梱包し、匿名配送にてお届けします📦\n\n";
  }

  const highlightBullets = highlights
    ? highlights
        .split(/[、,\n]/)
        .map((h) => h.trim())
        .filter(Boolean)
        .map((h) => `・${h}`)
        .join("\n")
    : "・無駄を削ぎ落とした洗練デザインで幅広いシーンに活躍\n・日常使いはもちろん、大切な方へのプチギフトにも好評\n・軽量かつ実用的でコストパフォーマンス抜群";

  const platformDisclaimer =
    platform === "shops"
      ? "※当店では国内入荷後に1点ずつ検品・動作確認を行っておりますが、海外インポート製品の特性上、微細なスレや外箱の軽微な凹みがある場合がございます。\n※万が一初期不良がございましたら、取引メッセージよりご連絡ください。交換または返金にて迅速に対応いたします。"
      : "※こちらは海外工場より直接仕入れたノーブランドのインポート製品です。\n日本製品と比べて製造過程における微小なスレや縫製の甘さがある場合がございます。1点ずつ国内検品済みですが、完璧を求める方はご遠慮ください。\n※万が一、初期不良等の明らかな破損・不備がございましたら、必ず【受取評価前】にご連絡をお願いいたします。誠心誠意、迅速に対応いたします。\n※モニター環境や撮影照明により、色味が実物と多少異なって見える可能性がございます。";

  const description = `${openingGreeting}\n\n${extraOffer}━━━━━━━━━━━━━━━━━━━━\n${toneHighlightLead}\n━━━━━━━━━━━━━━━━━━━━\n${highlightBullets}\n\n${specList}\n\n━━━━━━━━━━━━━━━━━━━━\n★ご購入前の確認事項（安心・安全なお取引のために）\n━━━━━━━━━━━━━━━━━━━━\n${platformDisclaimer}\n\n━━━━━━━━━━━━━━━━━━━━\n${baseTags} ${toneTags}`;

  // Pricing & Profit Simulation (Mercari 10% fee)
  const costJpy = Math.round(costCny * exchangeRate);
  const totalDirectCost = costJpy + shippingJpy;
  // Margin = (P - 0.1*P - totalDirectCost) / P = desiredProfitRate / 100
  // => P * (0.9 - desiredProfitRate/100) = totalDirectCost
  const denominator = Math.max(0.15, 0.9 - desiredProfitRate / 100);
  const rawRecPrice = totalDirectCost / denominator;
  // Round to Mercari psychological price ending in 80 (e.g. 1980, 2480)
  const recommendedPrice = Math.max(
    980,
    Math.ceil(rawRecPrice / 100) * 100 - 20
  );
  const mercariFee = Math.floor(recommendedPrice * 0.1);
  const estimatedProfit = recommendedPrice - mercariFee - totalDirectCost;
  const profitMarginPct = Math.round((estimatedProfit / recommendedPrice) * 1000) / 10;
  const breakEvenPrice = Math.ceil(totalDirectCost / 0.9 / 10) * 10;
  // Allow 200-300 JPY room for 100-yen daily drop / negotiation
  const negotiationFloorPrice = Math.max(
    breakEvenPrice + 200,
    recommendedPrice - 200
  );

  const ngWarnings = detectNgWords(`${sourceTitle} ${highlights} ${colorSize}`);

  const shopsCsvHeader = "商品名,商品説明,販売価格,在庫数,配送方法,発送までの日数";
  const shopsCsvRow = [
    csvCell(platform === "shops" ? titles[2].text : titles[0].text),
    csvCell(description),
    String(recommendedPrice),
    "5",
    csvCell("らくらくメルカリ便（匿名配送）"),
    csvCell("1〜2日で発送"),
  ].join(",");

  const markdownSheet = [
    `# MerEx AI Pro 出品シート（${coreNoun}）`,
    "",
    `- ターゲット文体: ${targetVibe}`,
    `- プラットフォーム: ${platform === "shops" ? "メルカリShops" : "メルカリ通常出品"}`,
    `- 推奨出品価格: ¥${recommendedPrice.toLocaleString()}（想定粗利 ¥${estimatedProfit.toLocaleString()} / 利益率 ${profitMarginPct}%）`,
    `- 値下げ交渉下限ライン: ¥${negotiationFloorPrice.toLocaleString()}（損益分岐点 ¥${breakEvenPrice.toLocaleString()}）`,
    "",
    "## 推奨タイトル 3パターン（40文字以内）",
    ...titles.map((t) => `- **${t.label}** (${t.length}/40文字): ${t.text}`),
    "",
    "## 最適化出品説明文",
    "```text",
    description,
    "```",
  ].join("\n");

  return {
    titles,
    description,
    pricing: {
      costJpy,
      shippingJpy,
      recommendedPrice,
      mercariFee,
      estimatedProfit,
      profitMarginPct,
      negotiationFloorPrice,
      breakEvenPrice,
    },
    ngWarnings,
    shopsCsvHeader,
    shopsCsvRow,
    markdownSheet,
  };
}
