import { useEffect, useRef, useState } from 'react';

interface RedSectionDividerProps {
  className?: string;
}

/** セクションの切れ目に細い赤ラインが横に走る演出（1種類のみ） */
export function RedSectionDivider({ className = '' }: RedSectionDividerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`mx-auto w-full max-w-5xl px-5 sm:px-8 ${className}`} aria-hidden="true">
      <div
        ref={ref}
        data-visible={visible ? 'true' : 'false'}
        className="red-divider-track"
      >
        <span className="red-divider-line" />
      </div>
    </div>
  );
}
