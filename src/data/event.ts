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

export interface SocialLinkItem {
  id: 'facebook' | 'threads' | 'x' | 'instagram';
  label: string;
  handle: string;
  href: string;
}

export const EVENT_DATA = {
  // 基本ブランド情報
  kicker: 'オヤジの本気を、見せる。',
  titleJa: 'オヤジキック',
  titleEn: 'OYAJI KICK',
  eventSubtitle: 'マーシャルワールドpresents 第16回オヤジキック 関東大会',
  seasonLabel: 'SEASON',
  ruleShort: '1分30秒 × 2R',

  // 開催日（UIには「5.24」のみ表示。年はここで管理し、過去日なら「終了しました」を表示）
  date: {
    year: 2026,
    month: 5,
    day: 24,
    display: '5.24',
    endedLabel: '終了しました（ゴールドジム 大森店にて開催）',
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
      id: 'eventName',
      label: '大会名',
      value: 'マーシャルワールドpresents 第16回オヤジキック 関東大会',
    },
    {
      id: 'organizer',
      label: '主催',
      value: 'オヤジ・オナゴキック',
    },
    {
      id: 'date',
      label: '開催日',
      value: '5.24（日）（終了しました）',
    },
    {
      id: 'venue',
      label: '会場',
      value: 'ゴールドジム 大森店',
    },
    {
      id: 'address',
      label: '住所',
      value: '〒143-0023 東京都大田区山王２丁目４−１ 7F 大森駅前ビル',
    },
    {
      id: 'access',
      label: '交通',
      value: 'JR京浜東北線『大森駅』西口より徒歩1分',
    },
    {
      id: 'rule',
      label: 'ルール',
      value: '1分30秒 × 2R',
    },
    {
      id: 'admission',
      label: '観戦方法',
      // 終了済みかつ未提供のため空文字にして行ごと非表示にする
      value: '',
    },
    {
      id: 'entry',
      label: '出場条件',
      // 空文字のため現在の画面ではこの行は自動非表示になる（記入すると表示される）
      value: '',
    },
  ] as EventOverviewItem[],

  // 出場選手（終了済みかつ実在のカード情報が未提供のため空配列にしてセクションごと非表示）
  // 確定した選手一覧を掲載する場合は以下のような要素を追加する:
  // { id: 'fighter-1', name: '選手名', comment: '一言コメント', cornerLabel: '' }
  fighters: {
    sectionTitle: '出場選手',
    lead: '本大会の出場選手一覧です。',
    items: [] as FighterEntry[],
  },

  // 当日の流れ（未確定のため空配列。空のときはセクションごと非表示になる）
  // 確定したら以下のような要素を追加する:
  // { id: 'open', time: '09:30', title: '受付・計量', note: '選手・スタッフ集合' }
  schedule: {
    sectionTitle: '当日の流れ',
    items: [] as ScheduleItem[],
  },

  // 大会案内・会場情報（終了済みのためチケット・エントリーは受付終了として無効表示）
  cta: {
    sectionTitle: '大会案内・会場情報',
    lead: '本大会は終了しました。会場の所在地とアクセスをご確認いただけます。',
    actions: [
      {
        id: 'tickets',
        label: 'チケット',
        description: '本大会の観戦チケット案内は終了しました',
        href: '',
        pendingLabel: '受付終了',
        external: true,
      },
      {
        id: 'entry',
        label: 'エントリー',
        description: '本大会の選手エントリーは終了しました',
        href: '',
        pendingLabel: '受付終了',
        external: true,
      },
      {
        id: 'access',
        label: '会場アクセス',
        description: 'ゴールドジム 大森店（大森駅西口より徒歩1分）',
        href: 'https://www.google.com/maps/search/?api=1&query=%E3%82%B4%E3%83%BC%E3%83%AB%E3%83%89%E3%82%B8%E3%83%A0%20%E5%A4%A7%E6%A3%AE%E5%BA%97%20%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%A4%A7%E7%94%B0%E5%8C%BA%E5%B1%B1%E7%8E%8B%EF%BC%92%E4%B8%81%E7%9B%AE%EF%BC%94%E2%88%92%EF%BC%91',
        pendingLabel: '受付終了',
        external: true,
      },
    ] as ActionLinkItem[],
  },

  // よくある質問（4つ・終了済みアーカイブ向けに最適化）
  faq: {
    sectionTitle: 'よくある質問',
    items: [
      {
        id: 'belongings',
        question: '観戦の持ち物は必要ですか？',
        answer:
          '本大会は終了しました。次回大会をご観戦の際は、動きやすい服装と飲み物をご用意のうえ、内履きの要否や飲食ルールなどは主催者（オヤジ・オナゴキック）の最新案内をご確認ください。',
      },
      {
        id: 'photo',
        question: '試合の撮影やSNS投稿はできますか？',
        answer:
          '撮影やSNS投稿の可否・マナーは大会ごとに定められています。ご観戦・ご参加の際は、各大会のルールおよび主催者・スタッフの案内に従ってください。',
      },
      {
        id: 'beginner',
        question: '格闘技の観戦が初めてでも大丈夫ですか？',
        answer:
          'はい、初めての方にも見やすい1分30秒 × 2Rの試合形式です。本大会の雰囲気は、ページ上部のハイライト動画からご覧いただけます。',
      },
      {
        id: 'rain',
        question: '雨天のときは開催されますか？',
        answer:
          '本大会の会場（ゴールドジム 大森店）は屋内施設です。今後開催される大会の天候時の対応については、各大会の開催要項と主催者の案内をご確認ください。',
      },
    ] as FaqItem[],
  },

  // 公式SNSリンク（ちゃんみつチャンネル）
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@i_am_chan_mitsu',
      href: 'https://www.instagram.com/i_am_chan_mitsu/',
    },
    {
      id: 'threads',
      label: 'Threads',
      handle: '@i_am_chan_mitsu',
      href: 'https://www.threads.com/@i_am_chan_mitsu',
    },
    {
      id: 'x',
      label: 'X',
      handle: '@chan_mitsu_ch',
      href: 'https://x.com/chan_mitsu_ch',
    },
  ] as SocialLinkItem[],

  // フッター
  footer: {
    organizerName: 'オヤジ・オナゴキック',
    copyrightText: '© 2026 ちゃんみつチャンネル',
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
