import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import {
  EVENT_DATA,
  getYouTubeWatchUrl,
  hasText,
  isActiveHref,
} from '../data/event';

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
                    : 'border-[#F5F1EC]/25 bg-[#130C08] text-[#F5F1EC] hover:border-[#D01E1E] hover:bg-[#1a100a]'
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
                無効・{action.pendingLabel}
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
