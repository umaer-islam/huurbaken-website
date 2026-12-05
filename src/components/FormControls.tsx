import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface CustomSelectProps<T extends string> {
  id: string;
  value: T;
  options: readonly SelectOption<T>[];
  onChange: (value: T) => void;
  ariaLabelledBy?: string;
  hasError?: boolean;
}

export function CustomSelect<T extends string>({
  id,
  value,
  options,
  onChange,
  ariaLabelledBy,
  hasError = false,
}: CustomSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() =>
    Math.max(
      0,
      options.findIndex((opt) => opt.value === value),
    ),
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    const idx = options.findIndex((opt) => opt.value === value);
    if (idx >= 0) setHighlightedIndex(idx);
  }, [value, options]);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (open) {
        const picked = options[highlightedIndex];
        if (picked) onChange(picked.value);
        setOpen(false);
      } else {
        setOpen(true);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative mt-2">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-labelledby={ariaLabelledBy}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] border px-4 py-3 text-left text-sm transition-all duration-200 cursor-pointer ${
          hasError
            ? 'border-[var(--color-error)] bg-[var(--color-error)]/[0.03]'
            : open
              ? 'border-[var(--color-deep-forest)] bg-[var(--color-white)] ring-2 ring-[var(--color-muted-gold)]/35'
              : 'border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)]/45 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-white)]'
        } text-[var(--color-text-primary)]`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[var(--color-muted-gold-dark)] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listboxId}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)]/60 bg-[var(--color-white)] p-1.5 shadow-[0_14px_34px_rgba(23,59,50,0.12)]"
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isHighlighted = index === highlightedIndex;

              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--color-deep-forest)] text-[var(--color-warm-ivory)] font-medium'
                      : isHighlighted
                        ? 'bg-[var(--color-warm-ivory)] text-[var(--color-deep-forest)]'
                        : 'text-[var(--color-text-primary)]'
                  }`}
                >
                  <span>{option.label}</span>
                  {isSelected && (
                    <Check className="h-4 w-4 shrink-0 text-[var(--color-muted-gold)]" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

interface CustomCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  hasError?: boolean;
  describedBy?: string;
  children: React.ReactNode;
}

export function CustomCheckbox({
  id,
  checked,
  onChange,
  hasError = false,
  describedBy,
  children,
}: CustomCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="group flex items-start gap-3.5 text-sm leading-relaxed text-[var(--color-text-secondary)] cursor-pointer select-none"
    >
      <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={hasError}
          aria-describedby={describedBy}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={`flex h-5 w-5 items-center justify-center rounded-[6px] border transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--color-muted-gold)] peer-focus-visible:ring-offset-2 ${
            checked
              ? 'border-[var(--color-deep-forest)] bg-[var(--color-deep-forest)] text-[var(--color-warm-ivory)]'
              : hasError
                ? 'border-[var(--color-error)] bg-[var(--color-error)]/[0.04]'
                : 'border-[var(--color-border-strong)] bg-[var(--color-warm-ivory)]/45 group-hover:border-[var(--color-deep-forest)] group-hover:bg-[var(--color-white)]'
          }`}
        >
          <motion.span
            initial={false}
            animate={{ scale: checked ? 1 : 0.4, opacity: checked ? 1 : 0 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
          </motion.span>
        </span>
      </span>
      <span>{children}</span>
    </label>
  );
}
