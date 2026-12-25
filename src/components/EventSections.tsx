import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import {
  EVENT_DATA,
  getYouTubeWatchUrl,
  hasText,
  isActiveHref,
  type SocialLinkItem,
} from '../data/event';

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
          <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
        </svg>
      );
  }
}

export function SocialLinksRow({ className = '' }: { className?: string }) {
  const links = EVENT_DATA.socialLinks.filter((item) => isActiveHref(item.href));
  if (links.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {links.map((social) => (
        <a
          key={social.id}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${social.label}（${social.handle}）を新しいタブで開く`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#F5F1EC]/20 bg-[#130C08] px-4 py-2 text-sm font-medium text-[#F5F1EC] transition-colors duration-200 hover:border-[#D01E1E] hover:bg-[#1e120c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F1EC]"
        >
          <SocialIcon id={social.id} />
          <span className="whitespace-nowrap">{social.label}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#C9BFB5]" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

/** 3. オヤジキックとは（厳密に3行） */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-20 mx-auto w-full max-w-4xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-24"
    >
      <h2
        id="about-heading"
        className="font-serif text-[clamp(1.65rem,5vw,2.25rem)] font-black tracking-[0.04em] text-[#F5F1EC]"
      >
        {EVENT_DATA.about.sectionTitle}
      </h2>

      <div className="mt-7 max-w-2xl space-y-5 text-[15px] leading-[1.85] text-[#F5F1EC]/95 sm:text-base sm:leading-[1.9]">
        {EVENT_DATA.about.lines.map((line, index) => (
          <p key={index} className="font-normal">
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}

/** 4. 大会概要（空の項目は行ごと非表示、スマホでは縦積み） */
export function OverviewSection() {
  const visibleItems = EVENT_DATA.overview.filter((item) => hasText(item.value));
  if (visibleItems.length === 0) return null;

  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="relative z-20 mx-auto w-full max-w-4xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-24"
    >
      <h2
        id="overview-heading"
        className="font-serif text-[clamp(1.65rem,5vw,2.25rem)] font-black tracking-[0.04em] text-[#F5F1EC]"
      >
        大会概要
      </h2>

      <dl className="mt-8 border-t border-[#F5F1EC]/20">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 gap-1.5 border-b border-[#F5F1EC]/15 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:py-6"
          >
            <dt className="text-sm font-bold tracking-[0.08em] text-[#C9BFB5]">
              {item.label}
            </dt>
            <dd className="text-[15px] leading-relaxed text-[#F5F1EC] tabular-nums sm:text-base">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** 5. 出場選手（顔写真なし。名前と一言コメントのみ） */
export function FightersSection() {
  const validFighters = EVENT_DATA.fighters.items.filter((fighter) => hasText(fighter.name));
  if (validFighters.length === 0) return null;

  return (
    <section
      id="fighters"
      aria-labelledby="fighters-heading"
      className="relative z-20 mx-auto w-full max-w-4xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-8">
        <h2
          id="fighters-heading"
          className="font-serif text-[clamp(1.65rem,5vw,2.25rem)] font-black tracking-[0.04em] text-[#F5F1EC]"
        >
          {EVENT_DATA.fighters.sectionTitle}
        </h2>
        {hasText(EVENT_DATA.fighters.lead) && (
          <p className="mt-2 text-sm leading-relaxed text-[#C9BFB5] sm:text-base">
            {EVENT_DATA.fighters.lead}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {validFighters.map((fighter) => (
          <article
            key={fighter.id}
            className="flex flex-col justify-between rounded-sm border border-[#F5F1EC]/15 bg-[#130C08] p-5 sm:p-6"
          >
            <div>
              {hasText(fighter.cornerLabel) && (
                <p className="mb-1.5 text-xs font-medium tracking-[0.1em] text-[#C9BFB5]">
                  {fighter.cornerLabel}
                </p>
              )}
              <h3 className="font-serif text-xl font-bold tracking-[0.03em] text-[#F5F1EC]">
                {fighter.name}
              </h3>
            </div>
            {hasText(fighter.comment) && (
              <p className="mt-3 text-sm leading-relaxed text-[#C9BFB5]">
                {fighter.comment}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

/** 6. 当日の流れ（未確定ならセクションごと非表示） */
export function ScheduleSection() {
  const validItems = EVENT_DATA.schedule.items.filter(
    (item) => hasText(item.time) || hasText(item.title)
  );
  if (validItems.length === 0) return null;

  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="relative z-20 mx-auto w-full max-w-4xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-24"
    >
      <h2
        id="schedule-heading"
        className="font-serif text-[clamp(1.65rem,5vw,2.25rem)] font-black tracking-[0.04em] text-[#F5F1EC]"
      >
        {EVENT_DATA.schedule.sectionTitle}
      </h2>

      <ol className="mt-8 border-t border-[#F5F1EC]/20">
        {validItems.map((item) => (
          <li
            key={item.id}
            className="grid grid-cols-1 gap-1 border-b border-[#F5F1EC]/15 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6 sm:py-5"
          >
            {hasText(item.time) && (
              <span className="font-sans text-sm font-bold text-[#D01E1E] tabular-nums sm:text-base">
                {item.time}
              </span>
            )}
            <div>
              {hasText(item.title) && (
                <p className="text-[15px] font-bold text-[#F5F1EC] sm:text-base">
                  {item.title}
                </p>
              )}
              {hasText(item.note) && (
                <p className="mt-1 text-sm text-[#C9BFB5]">{item.note}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** 7. 参加・観戦のCTA（リンク未定のものは無効状態と分かる表示） */
export function CtaSection() {
  const actions = EVENT_DATA.cta.actions.filter((action) => hasText(action.label));
  if (actions.length === 0) return null;

  return (
    <section
      id="participate"
      aria-labelledby="participate-heading"
      className="relative z-20 mx-auto w-full max-w-4xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-8">
        <h2
          id="participate-heading"
          className="font-serif text-[clamp(1.65rem,5vw,2.25rem)] font-black tracking-[0.04em] text-[#F5F1EC]"
        >
          {EVENT_DATA.cta.sectionTitle}
        </h2>
        {hasText(EVENT_DATA.cta.lead) && (
          <p className="mt-2 text-sm leading-relaxed text-[#C9BFB5] sm:text-base">
            {EVENT_DATA.cta.lead}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {actions.map((action, index) => {
          const active = isActiveHref(action.href);
          const isPrimary = index === 0;

          if (active) {
            return (
              <a
                key={action.id}
                href={action.href}
                target={action.external ? '_blank' : undefined}
                rel={action.external ? 'noopener noreferrer' : undefined}
                className={`flex min-h-[112px] flex-col justify-between rounded-sm border p-5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F1EC] ${
                  isPrimary
                    ? 'border-[#D01E1E] bg-[#D01E1E] text-[#F5F1EC] hover:bg-[#b21717]'
                    : 'border-[#D01E1E]/75 bg-[#180E09] text-[#F5F1EC] hover:border-[#D01E1E] hover:bg-[#22130c]'
                }`}
              >
                <div>
                  <span className="flex items-center justify-between gap-2 text-lg font-bold tracking-[0.04em]">
                    <span>{action.label}</span>
                    {action.external && (
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                  </span>
                  {hasText(action.description) && (
                    <span
                      className={`mt-2 block text-xs leading-relaxed ${
                        isPrimary ? 'text-[#F5F1EC]/90' : 'text-[#C9BFB5]'
                      }`}
                    >
                      {action.description}
                    </span>
                  )}
                </div>
                <span
                  className={`mt-4 block text-xs font-bold tracking-[0.08em] ${
                    isPrimary ? 'text-[#F5F1EC]' : 'text-[#F5F1EC]/90'
                  }`}
                >
                  {action.id === 'access' ? 'Googleマップで開く' : '開く'}
                </span>
              </a>
            );
          }

          return (
            <div
              key={action.id}
              aria-disabled="true"
              className="flex min-h-[112px] cursor-not-allowed flex-col justify-between rounded-sm border border-dashed border-[#F5F1EC]/20 bg-[#100A07] p-5 text-[#C9BFB5]"
            >
              <div>
                <p className="text-lg font-bold tracking-[0.04em] text-[#C9BFB5]/80">
                  {action.label}
                </p>
                {hasText(action.description) && (
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C9BFB5]/70">
                    {action.description}
                  </p>
                )}
              </div>
              <p className="mt-4 text-xs font-bold tracking-[0.08em] text-[#C9BFB5]">
                {action.pendingLabel}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** 8. よくある質問（4つ） */
export function FaqSection() {
  const validItems = EVENT_DATA.faq.items.filter(
    (item) => hasText(item.question) && hasText(item.answer)
  );
  const [openId, setOpenId] = useState<string | null>(validItems[0]?.id ?? null);

  if (validItems.length === 0) return null;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-20 mx-auto w-full max-w-4xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-24"
    >
      <h2
        id="faq-heading"
        className="font-serif text-[clamp(1.65rem,5vw,2.25rem)] font-black tracking-[0.04em] text-[#F5F1EC]"
      >
        {EVENT_DATA.faq.sectionTitle}
      </h2>

      <div className="mt-8 border-t border-[#F5F1EC]/20">
        {validItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="border-b border-[#F5F1EC]/15">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-bold leading-snug text-[#F5F1EC] transition-colors hover:text-[#D01E1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F1EC] sm:text-base"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#C9BFB5] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#D01E1E]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="pb-5 pr-6 text-sm leading-[1.85] text-[#C9BFB5] sm:text-[15px]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** 9. フッター */
export function FooterSection() {
  const watchUrl = getYouTubeWatchUrl(EVENT_DATA.highlight.youtubeVideoId);

  return (
    <footer className="relative z-20 border-t border-[#F5F1EC]/15 bg-[#080503]">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="font-serif text-lg font-black tracking-[0.06em] text-[#F5F1EC]">
            {EVENT_DATA.titleJa}
          </p>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit items-center gap-1.5 text-xs font-medium text-[#C9BFB5] underline decoration-[#F5F1EC]/25 underline-offset-4 transition-colors hover:text-[#F5F1EC] hover:decoration-[#D01E1E]"
          >
            <span>{EVENT_DATA.highlight.fallbackLinkLabel}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <p className="max-w-2xl text-xs leading-relaxed text-[#C9BFB5] sm:text-sm">
          {EVENT_DATA.footer.safetyNotice}
        </p>

        <div className="flex flex-col gap-1 border-t border-[#F5F1EC]/10 pt-5 text-xs text-[#C9BFB5]/85 sm:flex-row sm:items-center sm:justify-between">
          {hasText(EVENT_DATA.footer.organizerName) && (
            <p>主催：{EVENT_DATA.footer.organizerName}</p>
          )}
          {hasText(EVENT_DATA.footer.copyrightText) && (
            <p>{EVENT_DATA.footer.copyrightText}</p>
          )}
        </div>
      </div>
    </footer>
  );
}
