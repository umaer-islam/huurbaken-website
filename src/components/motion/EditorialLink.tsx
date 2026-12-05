import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface EditorialLinkProps {
  to: string;
  children: ReactNode;
  className?: string;
}

/**
 * Adapted from Motion Brew micro-interaction link pattern:
 * subtle Muted Gold hairline underline expansion on hover/focus.
 */
export function EditorialLink({ to, children, className = '' }: EditorialLinkProps) {
  return (
    <Link
      to={to}
      className={`group relative inline-flex items-center gap-2 pb-1 text-sm font-medium text-[var(--color-deep-forest)] transition-colors hover:text-[var(--color-deep-forest-hover)] ${className}`.trim()}
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-100 bg-[var(--color-muted-gold)] transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-x-105 group-hover:bg-[var(--color-deep-forest)]"
      />
    </Link>
  );
}
