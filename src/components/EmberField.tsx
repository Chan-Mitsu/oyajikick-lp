import type { CSSProperties } from 'react';

interface EmberConfig {
  left: string;
  size: string;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
}

// CSSアニメーションのみの火の粉（18個）。差し色の橙は火の粉だけに限定。
const EMBERS: EmberConfig[] = [
  { left: '4%', size: '3px', duration: '9.5s', delay: '-1.2s', drift: '18px', opacity: 0.72 },
  { left: '9%', size: '2px', duration: '11.2s', delay: '-5.4s', drift: '-14px', opacity: 0.55 },
  { left: '15%', size: '4px', duration: '8.4s', delay: '-3.1s', drift: '28px', opacity: 0.8 },
  { left: '21%', size: '2px', duration: '12.6s', delay: '-7.8s', drift: '12px', opacity: 0.48 },
  { left: '27%', size: '3px', duration: '9.8s', delay: '-0.6s', drift: '-22px', opacity: 0.68 },
  { left: '33%', size: '2px', duration: '10.4s', delay: '-4.9s', drift: '16px', opacity: 0.6 },
  { left: '39%', size: '3px', duration: '8.9s', delay: '-6.3s', drift: '-18px', opacity: 0.74 },
  { left: '44%', size: '2px', duration: '11.8s', delay: '-2.0s', drift: '20px', opacity: 0.52 },
  { left: '51%', size: '4px', duration: '9.2s', delay: '-8.1s', drift: '-26px', opacity: 0.78 },
  { left: '57%', size: '2px', duration: '12.1s', delay: '-3.7s', drift: '14px', opacity: 0.5 },
  { left: '63%', size: '3px', duration: '8.6s', delay: '-1.5s', drift: '24px', opacity: 0.75 },
  { left: '69%', size: '2px', duration: '10.9s', delay: '-6.8s', drift: '-16px', opacity: 0.58 },
  { left: '74%', size: '3px', duration: '9.4s', delay: '-4.2s', drift: '22px', opacity: 0.7 },
  { left: '80%', size: '2px', duration: '11.5s', delay: '-0.9s', drift: '-20px', opacity: 0.55 },
  { left: '86%', size: '4px', duration: '8.7s', delay: '-5.6s', drift: '16px', opacity: 0.8 },
  { left: '91%', size: '2px', duration: '12.4s', delay: '-2.8s', drift: '-14px', opacity: 0.46 },
  { left: '95%', size: '3px', duration: '9.9s', delay: '-7.2s', drift: '-22px', opacity: 0.66 },
  { left: '48%', size: '3px', duration: '10.2s', delay: '-9.0s', drift: '10px', opacity: 0.62 },
];

export function EmberField() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {EMBERS.map((ember, index) => {
        const style: CSSProperties = {
          left: ember.left,
          width: ember.size,
          height: ember.size,
          animationDuration: ember.duration,
          animationDelay: ember.delay,
          ['--ember-drift' as string]: ember.drift,
          ['--ember-opacity' as string]: String(ember.opacity),
        };
        return <span key={index} className="ember-particle" style={style} />;
      })}
    </div>
  );
}
