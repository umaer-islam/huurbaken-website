import { useEffect, useMemo, useState, type CSSProperties } from 'react';

type BlurPosition = 'top' | 'bottom' | 'left' | 'right';
type BlurCurve = 'linear' | 'bezier' | 'ease-in' | 'ease-out' | 'ease-in-out';

export interface GradualBlurProps {
  position?: BlurPosition;
  strength?: number;
  height?: string;
  steps?: number;
  curve?: BlurCurve;
  exponential?: boolean;
  opacity?: number;
  tint?: string;
  target?: 'parent' | 'page';
  autoHideNearBottom?: boolean;
  zIndex?: number;
  className?: string;
  style?: CSSProperties;
}

const CURVE_FUNCTIONS: Record<BlurCurve, (p: number) => number> = {
  linear: (p) => p,
  bezier: (p) => p * p * (3 - 2 * p),
  'ease-in': (p) => p * p,
  'ease-out': (p) => 1 - Math.pow(1 - p, 2),
  'ease-in-out': (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2),
};

const GRADIENT_DIRECTION: Record<BlurPosition, string> = {
  top: 'to top',
  bottom: 'to bottom',
  left: 'to left',
  right: 'to right',
};

/**
 * Progressive edge blur adapted from React Bits GradualBlur (TS-TW).
 */
export function GradualBlur({
  position = 'bottom',
  strength = 1.6,
  height = '4.5rem',
  steps = 5,
  curve = 'bezier',
  exponential = true,
  opacity = 1,
  tint = 'transparent',
  target = 'parent',
  autoHideNearBottom = true,
  zIndex = 20,
  className = '',
  style = {},
}: GradualBlurProps) {
  const isVertical = position === 'top' || position === 'bottom';
  const direction = GRADIENT_DIRECTION[position];
  const curveFn = CURVE_FUNCTIONS[curve];
  const shouldAutoHide = autoHideNearBottom && target === 'page' && position === 'bottom';
  const [nearBottom, setNearBottom] = useState(false);

  useEffect(() => {
    if (!shouldAutoHide || typeof window === 'undefined') return;

    const update = () => {
      const remaining =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setNearBottom(remaining <= 140);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [shouldAutoHide]);

  const layers = useMemo(() => {
    const count = Math.max(2, Math.min(8, steps));
    const increment = 100 / count;
    const result: CSSProperties[] = [];

    for (let i = 1; i <= count; i++) {
      const progress = curveFn(i / count);
      const blurPx = exponential
        ? Math.pow(2, progress * 3.2) * 0.55 * strength
        : progress * 4.5 * strength;

      const p1 = Math.max(0, Math.round((increment * i - increment) * 10) / 10);
      const p2 = Math.min(100, Math.round(increment * i * 10) / 10);
      const p3 = Math.min(100, Math.round((increment * i + increment) * 10) / 10);

      const mask = `linear-gradient(${direction}, transparent ${p1}%, black ${p2}%, black ${p3}%, transparent 100%)`;

      result.push({
        position: 'absolute',
        inset: 0,
        maskImage: mask,
        WebkitMaskImage: mask,
        backdropFilter: `blur(${blurPx.toFixed(2)}px)`,
        WebkitBackdropFilter: `blur(${blurPx.toFixed(2)}px)`,
        opacity,
      });
    }

    return result;
  }, [steps, curveFn, exponential, strength, direction, opacity]);

  const containerStyle: CSSProperties = {
    position: target === 'page' ? 'fixed' : 'absolute',
    pointerEvents: 'none',
    zIndex,
    opacity: nearBottom ? 0 : 1,
    transition: 'opacity 280ms ease-out',
    ...(isVertical
      ? { left: 0, right: 0, height, [position]: 0 }
      : { top: 0, bottom: 0, width: height, [position]: 0 }),
    ...style,
  };

  return (
    <div
      aria-hidden="true"
      className={`select-none ${className}`.trim()}
      style={containerStyle}
    >
      {layers.map((layerStyle, idx) => (
        <div key={idx} style={layerStyle} />
      ))}
      {tint !== 'transparent' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(${direction}, transparent 0%, ${tint} 100%)`,
          }}
        />
      )}
    </div>
  );
}

export default GradualBlur;
