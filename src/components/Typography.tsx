import type { ReactNode } from 'react';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';
type HeadingSize = 'display' | 'section' | 'card' | 'sub';

interface HeadingProps {
  as?: HeadingLevel;
  size?: HeadingSize;
  className?: string;
  children: ReactNode;
}

const HEADING_SIZE_CLASSES: Record<HeadingSize, string> = {
  display: 'text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-[-0.02em]',
  section: 'text-3xl sm:text-4xl leading-[1.15] tracking-[-0.015em]',
  card: 'text-xl sm:text-2xl leading-[1.25]',
  sub: 'text-lg sm:text-xl leading-[1.3]',
};

export function Heading({
  as: Component = 'h2',
  size = 'section',
  className = '',
  children,
}: HeadingProps) {
  return (
    <Component
      className={`font-[family-name:var(--font-serif)] font-normal text-[var(--color-text-primary)] ${HEADING_SIZE_CLASSES[size]} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}

type TextVariant = 'lead' | 'body' | 'small' | 'caption';

interface TextProps {
  as?: 'p' | 'span' | 'div';
  variant?: TextVariant;
  className?: string;
  children: ReactNode;
}

const TEXT_VARIANT_CLASSES: Record<TextVariant, string> = {
  lead: 'text-base sm:text-lg leading-relaxed text-[var(--color-text-secondary)]',
  body: 'text-base leading-relaxed text-[var(--color-text-primary)]',
  small: 'text-sm leading-relaxed text-[var(--color-text-secondary)]',
  caption: 'text-xs leading-normal text-[var(--color-text-secondary)]',
};

export function Text({
  as: Component = 'p',
  variant = 'body',
  className = '',
  children,
}: TextProps) {
  return (
    <Component
      className={`font-[family-name:var(--font-sans)] ${TEXT_VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}

interface EyebrowProps {
  className?: string;
  children: ReactNode;
}

export function Eyebrow({ className = '', children }: EyebrowProps) {
  return (
    <p
      className={`font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted-gold-dark)] ${className}`.trim()}
    >
      {children}
    </p>
  );
}
