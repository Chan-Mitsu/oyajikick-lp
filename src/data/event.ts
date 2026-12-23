/**
 * 大会情報の単一ソース。
 * - 画面コンポーネントに大会データを直書きせず、すべてここから参照する。
 * - 値が空文字（""）や空配列（[]）の項目は、行またはセクションごと非表示にする。
 * - 未確定の項目には「TODO:」を付けているため、公開前に実データへ差し替えること。
 */

export interface EventOverviewItem {
  id: string;
  label: string;
  value: string;
}

export interface FighterEntry {
  id: string;
  name: string;
  comment: string;
  /** 空文字の場合は画面に出さない */
  cornerLabel?: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  note?: string;
}

export interface ActionLinkItem {
  id: string;
  label: string;
  description: string;
  /** 空文字または "TODO:" で始まる場合は無効状態として表示する */
  href: string;
  /** 無効時にボタンへ添える状態ラベル */
  pendingLabel: string;
  /** 外部リンクかどうか */
  external?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const EVENT_DATA = {
  // 基本ブランド情報
  kicker: 'オヤジの本気を、見せる。',
  titleJa: 'オヤジキック',
  titleEn: 'OYAJI KICK',
  seasonLabel: 'SEASON',
  ruleShort: '1分30秒 × 2R',

  // 開催日（UIには「5.24」のみ表示。年はここで管理し、過去日なら「終了しました」を表示）
  date: {
    // TODO: 今年の5.24は終了済みの扱い。次回開催年が決まったら更新する（例: 2027）
    year: 2026,
    month: 5,
    day: 24,
    display: '5.24',
    endedLabel: '終了しました',
  },

  // 添付ポスター画像（差し替える場合は /hero.jpg 等へ変更。読込失敗時は暗いグラデーションに切替）
  heroImageUrl: '/assets/aistudio/ChatGPT_Image_2026_7_17__15_54_02_27b06bb9.jpg',
  heroImageAlt: 'オヤジキック 大会ポスター',

  // ハイライト動画（YouTube nocookie埋め込み。再生ボタンを押すまでiframeを読み込まない）
  highlight: {
    youtubeVideoId: 'GsROXUdCsoI',
    sectionTitle: 'ハイライト',
    caption: '試合の熱量とリングの空気を、まずは映像で。',
    playButtonLabel: 'ハイライトを再生',
    closeButtonLabel: '動画を閉じる',
    volumeNotice: '音量にご注意ください',
    fallbackLinkLabel: 'YouTubeで開く',
  },

  // オヤジキックとは（厳密に3行）
  about: {
    sectionTitle: 'オヤジキックとは',
    lines: [
      '日々の仕事や生活を抱えた大人が、正面から向き合って技と気迫をぶつけ合うキックボクシング大会です。',
      'ルールは1分30秒 × 2R。短いラウンドだからこそ、一進一退の濃密な攻防と明確な競技運営で進行します。',
      'リングに挑む選手と、その本気の姿を見届けたい観戦者のための大会です。',
    ] as [string, string, string],
  },

  // 大会概要（値が空の項目は行ごと画面に表示しない）
  overview: [
    {
      id: 'date',
      label: '開催日',
      value: '5.24（TODO: 開場・開始時刻を確定後に記入）',
    },
    {
      id: 'venue',
      label: '会場',
      value: 'TODO: 会場名・住所・最寄り駅を記入',
    },
    {
      id: 'rule',
      label: 'ルール',
      value: '1分30秒 × 2R（TODO: 階級・防具・判定基準などの詳細を記入）',
    },
    {
      id: 'admission',
      label: '観戦方法',
      value: 'TODO: チケット種別・当日券の有無・料金を記入',
    },
    {
      id: 'entry',
      label: '出場条件',
      // 空文字のため現在の画面ではこの行は自動非表示になる（記入すると表示される）
      value: '',
    },
  ] as EventOverviewItem[],

  // 出場選手（顔写真なし。名前と一言コメントのみ。実在選手は確認できていないためTODOで仮置き）
  fighters: {
    sectionTitle: '出場選手',
    lead: 'カード詳細は確定次第、順次公開します。',
    items: [
      {
        id: 'fighter-1',
        name: 'TODO: 出場選手名 A',
        comment: 'TODO: 選手の一言コメントを入力',
        cornerLabel: '',
      },
      {
        id: 'fighter-2',
        name: 'TODO: 出場選手名 B',
        comment: 'TODO: 選手の一言コメントを入力',
        cornerLabel: '',
      },
      {
        id: 'fighter-3',
        name: 'TODO: 出場選手名 C',
        comment: 'TODO: 選手の一言コメントを入力',
        cornerLabel: '',
      },
      {
        id: 'fighter-4',
        name: 'TODO: 出場選手名 D',
        comment: 'TODO: 選手の一言コメントを入力',
        cornerLabel: '',
      },
    ] as FighterEntry[],
  },

  // 当日の流れ（未確定のため空配列。空のときはセクションごと非表示になる）
  // 確定したら以下のような要素を追加する:
  // { id: 'open', time: '09:30', title: '受付・計量', note: '選手・スタッフ集合' }
  schedule: {
    sectionTitle: '当日の流れ',
    items: [] as ScheduleItem[],
  },

  // 参加・観戦CTA（href が空または "TODO:" 始まりのものは無効表示）
  cta: {
    sectionTitle: '参加・観戦案内',
    lead: 'リンク確定後、こちらからお手続き・アクセス確認ができます。',
    actions: [
      {
        id: 'tickets',
        label: 'チケット',
        description: '観戦チケットの案内・購入ページ',
        href: '',
        pendingLabel: 'リンク準備中',
        external: true,
      },
      {
        id: 'entry',
        label: 'エントリー',
        description: '選手出場エントリーの案内・申込ページ',
        href: '',
        pendingLabel: 'リンク準備中',
        external: true,
      },
      {
        id: 'access',
        label: '会場アクセス',
        description: '会場地図・最寄り駅からのルート案内',
        href: '',
        pendingLabel: 'リンク準備中',
        external: true,
      },
    ] as ActionLinkItem[],
  },

  // よくある質問（4つ）
  faq: {
    sectionTitle: 'よくある質問',
    items: [
      {
        id: 'belongings',
        question: '観戦の持ち物は必要ですか？',
        answer:
          '動きやすい服装と飲み物があると安心です。TODO: 土足可否（内履きの要否）や飲食物の持ち込みルールが確定したら追記します。',
      },
      {
        id: 'photo',
        question: '試合の撮影やSNS投稿はできますか？',
        answer:
          'TODO: 写真・動画撮影の可否、フラッシュ禁止の有無、SNS公開ルールを主催方針に合わせて記入してください。',
      },
      {
        id: 'beginner',
        question: '格闘技の観戦が初めてでも大丈夫ですか？',
        answer:
          'はい、初めての方にも見やすい1分30秒 × 2Rの試合進行です。観戦エリアや応援マナーについては当日の案内に従ってください。',
      },
      {
        id: 'rain',
        question: '雨天のときは開催されますか？',
        answer:
          'TODO: 屋内会場のため通常開催／屋外会場のため順延など、天候時の開催方針と告知手段を記入してください。',
      },
    ] as FaqItem[],
  },

  // フッター
  footer: {
    organizerName: 'TODO: 主催者名（団体・運営事務局名）を記入',
    copyrightText: '© 2026 TODO: 主催者名',
    safetyNotice:
      '会場内では大会ルールおよび主催者・スタッフの指示に従ってください。安全かつ気持ちよい競技観戦へのご協力をお願いいたします。',
  },
};

/** YouTube通常リンクを生成 */
export function getYouTubeWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
}

/** YouTube nocookie埋め込みURLを生成（自動再生は行わない） */
export function getYouTubeEmbedUrl(videoId: string): string {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
}

/** 開催日が今日より前（過去日）かどうかをローカル日付ベースで判定 */
export function isEventEnded(referenceDate: Date = new Date()): boolean {
  const todayStart = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  const eventDate = new Date(
    EVENT_DATA.date.year,
    EVENT_DATA.date.month - 1,
    EVENT_DATA.date.day
  );
  return eventDate.getTime() < todayStart.getTime();
}

/** 値が空でないか判定（空白のみも空とみなす） */
export function hasText(value: string | undefined | null): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

/** リンクが有効なURLとして利用可能か判定 */
export function isActiveHref(href: string | undefined | null): boolean {
  if (!hasText(href)) return false;
  const trimmed = href.trim();
  if (trimmed.startsWith('TODO:')) return false;
  return /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(trimmed);
}
