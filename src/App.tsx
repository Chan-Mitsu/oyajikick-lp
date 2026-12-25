import { useCallback, useMemo, useState } from 'react';
import { EmberField } from './components/EmberField';
import { HeroSection } from './components/HeroSection';
import { HighlightSection } from './components/HighlightSection';
import { RedSectionDivider } from './components/RedSectionDivider';
import {
  AboutSection,
  CtaSection,
  FaqSection,
  FightersSection,
  FooterSection,
  OverviewSection,
  ScheduleSection,
} from './components/EventSections';
import { EVENT_DATA, hasText, isEventEnded } from './data/event';

export default function App() {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);

  const ended = useMemo(() => isEventEnded(), []);
  const hasFighters = EVENT_DATA.fighters.items.some((fighter) => hasText(fighter.name));
  const hasSchedule = EVENT_DATA.schedule.items.some(
    (item) => hasText(item.time) || hasText(item.title)
  );

  const handleHeroPlay = useCallback(() => {
    setIsPlayerOpen(true);
    const target = document.getElementById('highlight');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#0A0705] text-[#F5F1EC]">
      {/* CSSアニメーションの火の粉（prefers-reduced-motionで自動停止） */}
      <EmberField />

      {/* 控えめな固定ヘッダー（スマホで画面高さの15%未満・タップ領域44px以上） */}
      <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-[#F5F1EC]/10 bg-[#0A0705]/88 backdrop-blur-sm">
        <div className="mx-auto flex h-full w-full max-w-5xl items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
          <a
            href="#top"
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap font-serif text-base font-black tracking-[0.06em] text-[#F5F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F1EC] sm:text-lg"
          >
            {EVENT_DATA.titleJa}
          </a>

          <nav
            aria-label="ページ内ナビゲーション"
            className="hidden items-center gap-6 text-xs font-medium text-[#C9BFB5] md:flex"
          >
            <a
              href="#highlight"
              className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap transition-colors hover:text-[#F5F1EC]"
            >
              ハイライト
            </a>
            <a
              href="#about"
              className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap transition-colors hover:text-[#F5F1EC]"
            >
              大会とは
            </a>
            <a
              href="#overview"
              className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap transition-colors hover:text-[#F5F1EC]"
            >
              大会概要
            </a>
            {hasFighters && (
              <a
                href="#fighters"
                className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap transition-colors hover:text-[#F5F1EC]"
              >
                出場選手
              </a>
            )}
            <a
              href="#faq"
              className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap transition-colors hover:text-[#F5F1EC]"
            >
              よくある質問
            </a>
          </nav>

          <a
            href="#highlight"
            onClick={(e) => {
              e.preventDefault();
              handleHeroPlay();
            }}
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-sm border border-[#D01E1E]/80 bg-[#D01E1E] px-4 py-2 text-xs font-bold tracking-[0.06em] text-[#F5F1EC] transition-colors hover:bg-[#b21717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F1EC]"
          >
            動画を見る
          </a>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="relative z-20 bg-charred-fade">
        <HeroSection ended={ended} onPlayHighlight={handleHeroPlay} />

        <RedSectionDivider />
        <HighlightSection
          isOpen={isPlayerOpen}
          onOpen={() => setIsPlayerOpen(true)}
          onClose={() => setIsPlayerOpen(false)}
        />

        <RedSectionDivider />
        <AboutSection />

        <RedSectionDivider />
        <OverviewSection />

        {hasFighters && (
          <>
            <RedSectionDivider />
            <FightersSection />
          </>
        )}

        {hasSchedule && (
          <>
            <RedSectionDivider />
            <ScheduleSection />
          </>
        )}

        <RedSectionDivider />
        <CtaSection />

        <RedSectionDivider />
        <FaqSection />
      </main>

      <FooterSection />
    </div>
  );
}
