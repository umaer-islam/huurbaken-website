import type { ReactNode } from 'react';

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

export function Container({ className = '', children }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[var(--container-max-width)] px-5 sm:px-8 ${className}`.trim()}>
      {children}
    </div>
  );
}
