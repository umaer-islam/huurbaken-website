import type { ReactNode } from 'react';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';
type HeadingSize = 'display' | 'page' | 'section' | 'card' | 'sub';

interface HeadingProps {
  as?: HeadingLevel;
  size?: HeadingSize;
  className?: string;
  children: ReactNode;
}

const HEADING_SIZE_CLASSES: Record<HeadingSize, string> = {
  display: 'text-[length:var(--text-display)] leading-[1.06] tracking-[-0.022em]',
  page: 'text-[length:var(--text-page)] leading-[1.1] tracking-[-0.018em]',
  section: 'text-[length:var(--text-section)] leading-[1.15] tracking-[-0.015em]',
  card: 'text-[length:var(--text-card)] leading-[1.25] tracking-[-0.01em]',
  sub: 'text-[length:var(--text-sub)] leading-[1.3]',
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
  lead: 'text-[length:var(--text-lead)] leading-[1.65] text-[var(--color-text-secondary)]',
  body: 'text-base leading-[1.7] text-[var(--color-text-primary)]',
  small: 'text-sm leading-[1.65] text-[var(--color-text-secondary)]',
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
      className={`inline-flex items-center gap-3 font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-muted-gold-dark)] ${className}`.trim()}
    >
      <span aria-hidden="true" className="h-[1px] w-5 bg-[var(--color-muted-gold)]" />
      <span>{children}</span>
    </p>
  );
}
