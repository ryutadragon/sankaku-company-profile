export type Service = {
  id: string;
  num: string;
  label: string;
  title: string;
  description: string;
};

export type Project = {
  id: string;
  client: string;
  headline: string;
  subtitle: string;
  description: string;
  thumbnail: string;
  tags: string[];
  stats: { value: string; label: string }[];
};

export type Strength = {
  id: string;
  num: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    id: "strategy",
    num: "01",
    label: "STRATEGY",
    title: "戦略設計",
    description:
      "ターゲット分析、コンセプト開発、KPI設計、コンテンツ戦略の立案。撮影前の\u201c設計\u201dにこそ、最大の価値を置いています。",
  },
  {
    id: "production",
    num: "02",
    label: "PRODUCTION",
    title: "映像制作",
    description:
      "ブランドムービー、採用動画、YouTubeシリーズ、ドキュメンタリー。クオリティと継続性を両立する体制を整えています。",
  },
  {
    id: "operation",
    num: "03",
    label: "OPERATION",
    title: "運用・分析",
    description:
      "SNS運用、YouTubeチャンネル運営、データ分析、改善サイクル。継続的にPDCAを回し、成果を最大化します。",
  },
];

export const projects: Project[] = [
  {
    id: "jal",
    client: "JAL / Japan Airlines",
    headline: "空港の現場を、\nドキュメンタリーに。",
    subtitle: "JAL公式YouTube 密着ドキュメンタリー",
    description:
      "グランドハンドリングスタッフの現場に密着し、プロフェッショナルの仕事と想いを映像で伝える採用ブランディングシリーズ。空港の日常とリアルな声を通して、JALで働く魅力を正直に届けます。",
    thumbnail: "https://img.youtube.com/vi/2mGi0rQEgMc/maxresdefault.jpg",
    tags: ["採用ブランディング", "ドキュメンタリー", "YouTube"],
    stats: [
      { value: "2本", label: "シリーズ本数" },
      { value: "密着型", label: "フォーマット" },
    ],
  },
  {
    id: "dena",
    client: "DeNA / 事業家のDNA",
    headline: "経営者の本音を、\n引き出す。",
    subtitle: "事業家のDNA 〜事業家を目指すあなたへ〜",
    description:
      "南場智子氏を中心に、事業家のリアルな思考プロセスを掘り下げる採用ブランディングチャンネル。CyberAgent藤田晋氏とのガチ対談など、経営トップの肉声を通して学生・若手に「DeNAで働く意味」を伝える設計を担いました。",
    thumbnail: "https://img.youtube.com/vi/LNd2Cif-55M/maxresdefault.jpg",
    tags: ["採用ブランディング", "YouTube", "経営者インタビュー"],
    stats: [
      { value: "8x", label: "再生時間・登録者数 成長倍率" },
      { value: "南場智子", label: "出演" },
    ],
  },
  {
    id: "layerx",
    client: "LayerX",
    headline: "本音で語る、\nセールスの現場。",
    subtitle: "営業女子の本音対談シリーズ",
    description:
      "LayerXのセールス職女性社員が、辞めたいと思った瞬間・転職のベストタイミング・結婚出産後のキャリアまで本音で語る対談動画。候補者が本当に知りたい\u201cリアル\u201dを引き出す構成で、BtoB SaaSの採用ブランディングに新しい角度を提供しています。",
    thumbnail: "https://img.youtube.com/vi/AABei8mvg6E/maxresdefault.jpg",
    tags: ["採用ブランディング", "対談", "BtoB SaaS"],
    stats: [
      { value: "対談型", label: "フォーマット" },
      { value: "2026.03", label: "公開" },
    ],
  },
  {
    id: "pivot",
    client: "PIVOT",
    headline: "ビジネスメディアを、\n動かす。",
    subtitle: "PIVOT公式YouTubeチャンネル",
    description:
      "日本最大級のビジネスメディア「PIVOT」の企画・制作に参画。経営・投資・キャリアをテーマにしたトップティアの番組制作を通じて、メガチャンネルを支える制作パートナーとして貢献しています。",
    thumbnail: "https://img.youtube.com/vi/E3MPe9sLa40/maxresdefault.jpg",
    tags: ["ビジネスメディア", "YouTube", "番組制作"],
    stats: [
      { value: "300万+", label: "チャンネル登録者" },
      { value: "継続", label: "制作パートナー" },
    ],
  },
  {
    id: "goodpatch",
    client: "Goodpatch / よはく",
    headline: "デザイナーの、\n思考を映す。",
    subtitle: "グッドパッチの「よはく」",
    description:
      "デザインファームGoodpatchの採用・カルチャー発信チャンネル「よはく」の立ち上げと運営を担当。メンバー一人ひとりの価値観を11の質問で掘り下げるシリーズを通して、ブランドを静謐に、深く伝えます。",
    thumbnail: "https://img.youtube.com/vi/cOfnn9zr1cs/maxresdefault.jpg",
    tags: ["採用ブランディング", "カルチャー発信", "YouTube"],
    stats: [
      { value: "2024", label: "チャンネル立ち上げ" },
      { value: "ゼロイチ", label: "企画・運用" },
    ],
  },
  {
    id: "sotetsu",
    client: "相模鉄道 / Sotetsu",
    headline: "鉄道会社のSNSを、\nエンタメに。",
    subtitle: "相鉄公式Instagram @sagami_railway 運用",
    description:
      "新型車両13000系のデビュー動画で、アカウント史上最大のエンゲージメントを記録。リーチは前月比+1,147%と、堅い印象になりがちな鉄道会社の公式SNSをエンタメコンテンツへと変革しました。",
    thumbnail:
      "https://img.youtube.com/vi/2mGi0rQEgMc/maxresdefault.jpg",
    tags: ["Instagram運用", "SNSマーケティング", "鉄道・交通"],
    stats: [
      { value: "19,394", label: "いいね（単一投稿）" },
      { value: "+1,147%", label: "リーチ前月比" },
    ],
  },
];

export const strengths: Strength[] = [
  {
    id: "strategy",
    num: "01",
    title: "戦略から設計できる",
    description:
      "単なる\u201c制作会社\u201dではなく、チャンネルコンセプト・ターゲット設計・コンテンツ戦略の上流から伴走。DeNA「事業家のDNA」で再生時間・登録者数を8倍に成長させた実績があります。",
  },
  {
    id: "interview",
    num: "02",
    title: "人を引き出す力",
    description:
      "南場智子氏、近本光司選手、LayerXの若手セールスなど、立場を問わず相手の本音を引き出すインタビュー設計。ポッドキャストアワード企画賞はその証です。",
  },
  {
    id: "operation",
    num: "03",
    title: "継続運用のノウハウ",
    description:
      "YouTube・Instagram・Podcastを横断した継続運用の経験。単発ではなく\u201cチャンネルを育てる\u201d視点で、PDCAを回し成果を積み上げます。",
  },
  {
    id: "ai",
    num: "04",
    title: "AI × クリエイティブ",
    description:
      "代表・竹内はChatGPT/Claude講師としても活動。AIツールを活用した企画開発・リサーチ・運用自動化で、従来比数倍の生産性を実現します。",
  },
];

export const clients = [
  "DeNA",
  "JAL",
  "LayerX",
  "Goodpatch",
  "PIVOT",
  "相鉄グループ",
  "IFA Leading",
  "AlphaDrive",
  "伊勢丹新宿",
];
