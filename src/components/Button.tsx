import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'inverse';
type ButtonSize = 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-deep-forest)] text-[var(--color-warm-ivory)] hover:bg-[var(--color-deep-forest-hover)] border border-transparent',
  secondary:
    'bg-transparent text-[var(--color-deep-forest)] border border-[var(--color-border-strong)] hover:bg-[var(--color-warm-ivory-muted)]/70 hover:border-[var(--color-deep-forest)]',
  inverse:
    'bg-[var(--color-warm-ivory)] text-[var(--color-deep-forest)] hover:bg-[var(--color-white)] border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-sm',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] font-medium tracking-[0.01em] transition-all duration-200 ease-[var(--ease-editorial)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65 cursor-pointer';

interface ButtonLinkProps {
  to: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  children: ReactNode;
}

export function ButtonLink({
  to,
  variant = 'primary',
  size = 'lg',
  className = '',
  onClick,
  children,
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'lg',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
