import { useState } from 'react';
import { ExternalLink, Play, Volume2, X } from 'lucide-react';
import {
  EVENT_DATA,
  getYouTubeEmbedUrl,
  getYouTubeWatchUrl,
  hasText,
  isActiveHref,
} from '../data/event';
import { SocialLinksRow } from './EventSections';

interface HighlightSectionProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export function HighlightSection({ isOpen, onOpen, onClose }: HighlightSectionProps) {
  const [posterFailed, setPosterFailed] = useState(false);
  const [iframeFailed, setIframeFailed] = useState(false);

  const videoId = EVENT_DATA.highlight.youtubeVideoId;
  const embedUrl = getYouTubeEmbedUrl(videoId);
  const watchUrl = getYouTubeWatchUrl(videoId);
  const showPoster = hasText(EVENT_DATA.heroImageUrl) && !posterFailed;

  const handleClose = () => {
    setIframeFailed(false);
    onClose();
  };

  return (
    <section
      id="highlight"
      aria-labelledby="highlight-heading"
      className="relative z-20 mx-auto w-full max-w-4xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="highlight-heading"
            className="font-serif text-[clamp(1.65rem,5vw,2.25rem)] font-black tracking-[0.04em] text-[#F5F1EC]"
          >
            {EVENT_DATA.highlight.sectionTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#C9BFB5] sm:text-base">
            {EVENT_DATA.highlight.caption}
          </p>
        </div>

        {/* 音量注意（常に視認可能） */}
        <p className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium tracking-[0.04em] text-[#C9BFB5]">
          <Volume2 className="h-4 w-4 shrink-0 text-[#D01E1E]" aria-hidden="true" />
          <span>{EVENT_DATA.highlight.volumeNotice}</span>
        </p>
      </div>

      {/* 16:9 動画エリア（初期表示ではiframeを読み込まない／失敗時も白い箱を残さない） */}
      <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-[#F5F1EC]/20 bg-[#120B07]">
        {!isOpen ? (
          <button
            type="button"
            onClick={onOpen}
            aria-label={`${EVENT_DATA.highlight.playButtonLabel}（16:9で開く）`}
            className="group relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#120B07] text-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#F5F1EC]"
          >
            {showPoster ? (
              <img
                src={EVENT_DATA.heroImageUrl}
                alt={EVENT_DATA.heroImageAlt}
                referrerPolicy="no-referrer"
                onError={() => setPosterFailed(true)}
                className="absolute inset-0 h-full w-full object-cover object-center opacity-55 transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#2d140a_0%,#120b07_65%,#0a0705_100%)]"
              />
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0705]/90 via-[#0A0705]/45 to-[#0A0705]/70"
            />

            <div className="relative z-10 flex flex-col items-center gap-3 px-4">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#F5F1EC]/35 bg-[#D01E1E] text-[#F5F1EC] shadow-[0_8px_28px_rgba(10,7,5,0.8)] transition-transform duration-200 group-hover:scale-105 sm:h-20 sm:w-20">
                <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold tracking-[0.08em] text-[#F5F1EC] [text-shadow:0_2px_10px_rgba(10,7,5,0.95)] sm:text-base">
                {EVENT_DATA.highlight.playButtonLabel}
              </span>
              <span className="text-xs text-[#C9BFB5]">
                クリックすると動画プレーヤーを開きます
              </span>
            </div>
          </button>
        ) : iframeFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#120B07] px-6 text-center">
            <p className="max-w-sm text-sm leading-relaxed text-[#F5F1EC]">
              この環境では動画の埋め込みを表示できませんでした。下のリンクからYouTubeで直接ご覧いただけます。
            </p>
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#F5F1EC]/25 bg-[#D01E1E] px-5 py-2.5 text-sm font-bold text-[#F5F1EC] transition-colors hover:bg-[#b21717]"
            >
              <span>{EVENT_DATA.highlight.fallbackLinkLabel}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <iframe
            src={embedUrl}
            title={`${EVENT_DATA.titleJa} ${EVENT_DATA.highlight.sectionTitle}`}
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            onError={() => setIframeFailed(true)}
            className="absolute inset-0 h-full w-full border-0 bg-[#0A0705]"
          />
        )}
      </div>

      {/* 下部コントロール行：閉じるボタン（開いている時）＋ 必須の「YouTubeで開く」リンク */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#F5F1EC] underline decoration-[#D01E1E] underline-offset-4 transition-colors hover:text-[#D01E1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F1EC]"
          >
            <span>{EVENT_DATA.highlight.fallbackLinkLabel}</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          {isOpen && (
            <span className="text-xs text-[#C9BFB5]">
              表示されない場合は上のリンクをご利用ください
            </span>
          )}
        </div>

        {isOpen && (
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-[#F5F1EC]/25 bg-[#160E09] px-4 py-2 text-sm font-medium text-[#F5F1EC] transition-colors hover:border-[#D01E1E] hover:bg-[#1e120c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F1EC]"
          >
            <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{EVENT_DATA.highlight.closeButtonLabel}</span>
          </button>
        )}
      </div>

      {/* ハイライト直下：公式SNSリンクボタン */}
      {EVENT_DATA.socialLinks.some((item) => isActiveHref(item.href)) && (
        <div className="mt-7 flex flex-col gap-3 border-t border-[#F5F1EC]/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-bold tracking-[0.12em] text-[#C9BFB5]">
            SNS・最新情報
          </p>
          <SocialLinksRow />
        </div>
      )}
    </section>
  );
}
