import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { EVENT_DATA, getYouTubeWatchUrl, hasText } from '../data/event';

interface HeroSectionProps {
  ended: boolean;
  onPlayHighlight: () => void;
}

export function HeroSection({ ended, onPlayHighlight }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showPosterImage = hasText(EVENT_DATA.heroImageUrl) && !imageFailed;
  const watchUrl = getYouTubeWatchUrl(EVENT_DATA.highlight.youtubeVideoId);

  return (
    <section
      id="top"
      aria-label="ファーストビュー"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#0A0705] pt-16 pb-12 sm:pt-20 sm:pb-16"
    >
      {/* 背景ポスター画像（読込失敗時は暗い焦げ茶グラデーションで崩れない） */}
      {showPosterImage ? (
        <img
          src={EVENT_DATA.heroImageUrl}
          alt={EVENT_DATA.heroImageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-top opacity-70 sm:object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#2b130a_0%,#140b07_48%,#0a0705_100%)]"
        />
      )}

      {/* リングロープの細い水平線＋墨ハーフトーン */}
      <div aria-hidden="true" className="ring-ropes-backdrop absolute inset-0 opacity-60" />
      <div aria-hidden="true" className="gekiga-halftone absolute inset-0" />

      {/* 文字の可読性を最優先にした多段グラデーションスクリム */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,7,5,0.82)_0%,rgba(10,7,5,0.48)_28%,rgba(10,7,5,0.72)_58%,rgba(10,7,5,0.92)_85%,#0a0705_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(10,7,5,0.72)_0%,rgba(10,7,5,0.38)_55%,rgba(10,7,5,0.88)_100%)]"
      />

      {/* コンテンツ本体 */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        {/* 上部の小さなキャッチ */}
        <p className="mb-4 text-sm font-bold tracking-[0.22em] text-[#F5F1EC] [text-shadow:0_2px_12px_rgba(10,7,5,0.95)] sm:mb-5 sm:text-base">
          {EVENT_DATA.kicker}
        </p>

        {/* 中央：筆文字風メインタイトル */}
        <h1 className="flex flex-col items-center">
          <span className="brush-title-red block text-[clamp(2.85rem,13vw,6.2rem)] leading-[1.06] tracking-[0.04em] sm:tracking-[0.06em]">
            {EVENT_DATA.titleJa}
          </span>
          <span className="mt-2 block font-serif text-[clamp(1.05rem,4vw,1.6rem)] font-black tracking-[0.28em] text-[#F5F1EC] [text-shadow:0_2px_14px_rgba(10,7,5,0.98)]">
            {EVENT_DATA.titleEn}
          </span>
        </h1>

        {hasText(EVENT_DATA.eventSubtitle) && (
          <p className="mt-3 max-w-md text-balance text-xs font-medium tracking-[0.08em] text-[#F5F1EC]/90 [text-shadow:0_2px_10px_rgba(10,7,5,0.95)] sm:text-sm">
            {EVENT_DATA.eventSubtitle}
          </p>
        )}

        {/* 中央：ハイライト再生の大きなボタン */}
        <div className="mt-8 flex w-full max-w-sm flex-col items-center gap-3 sm:mt-10">
          <button
            type="button"
            onClick={onPlayHighlight}
            className="group inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-sm border border-[#F5F1EC]/25 bg-[#D01E1E] px-7 py-3.5 text-base font-bold tracking-[0.08em] text-[#F5F1EC] shadow-[0_12px_32px_rgba(208,30,30,0.38)] transition-all duration-200 hover:bg-[#b21717] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F1EC] active:scale-[0.99] sm:w-auto sm:min-w-[280px]"
          >
            <Play
              className="h-5 w-5 shrink-0 fill-current transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">{EVENT_DATA.highlight.playButtonLabel}</span>
          </button>

          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-medium tracking-[0.06em] text-[#F5F1EC]/90 underline decoration-[#F5F1EC]/40 underline-offset-4 transition-colors hover:text-[#F5F1EC] hover:decoration-[#D01E1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F1EC]"
          >
            <span>{EVENT_DATA.highlight.fallbackLinkLabel}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* 下部：開催日「5.24 SEASON」とルール「1分30秒 × 2R」 */}
        <div className="mt-8 w-full max-w-md border-t border-b border-[#F5F1EC]/25 bg-[#0A0705]/65 px-4 py-4 backdrop-blur-[2px] sm:mt-10 sm:px-6">
          <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-5">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-3xl font-black tracking-[0.04em] text-[#F5F1EC] tabular-nums [text-shadow:0_2px_10px_rgba(10,7,5,0.95)] sm:text-4xl">
                {EVENT_DATA.date.display}
              </span>
              <span className="font-sans text-xs font-bold tracking-[0.22em] text-[#D01E1E] sm:text-sm">
                {EVENT_DATA.seasonLabel}
              </span>
            </div>

            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-[#F5F1EC]/30 sm:inline-block"
            />

            <p className="font-sans text-lg font-bold tracking-[0.08em] text-[#F5F1EC] tabular-nums sm:text-xl">
              {EVENT_DATA.ruleShort}
            </p>
          </div>

          {ended && (
            <p className="mt-2.5 text-center text-xs font-bold tracking-[0.14em] text-[#C9BFB5]">
              {EVENT_DATA.date.endedLabel}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
