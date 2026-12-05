import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/Container';
import { Eyebrow, Heading, Text } from '@/components/Typography';

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonTo: string;
  tone?: 'forest' | 'ivory';
}

export function CTASection({
  eyebrow,
  title,
  description,
  buttonLabel,
  buttonTo,
  tone = 'forest',
}: CTASectionProps) {
  const isForest = tone === 'forest';

  return (
    <section
      className={
        isForest
          ? 'bg-[var(--color-deep-forest)] py-16 sm:py-24 text-[var(--color-warm-ivory)]'
          : 'border-y border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)]/55 py-16 sm:py-24'
      }
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            {eyebrow && (
              <Eyebrow className={isForest ? 'text-[var(--color-muted-gold)]' : ''}>
                {eyebrow}
              </Eyebrow>
            )}
            <Heading
              as="h2"
              size="section"
              className={`mt-3 ${isForest ? 'text-[var(--color-warm-ivory)]' : ''}`}
            >
              {title}
            </Heading>
            <Text
              variant="lead"
              className={`mt-4 ${isForest ? 'text-[var(--color-warm-ivory)]/80' : ''}`}
            >
              {description}
            </Text>
          </div>

          <Link
            to={buttonTo}
            className={`inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-sm)] px-6 py-3.5 text-sm font-medium transition-colors ${
              isForest
                ? 'bg-[var(--color-warm-ivory)] text-[var(--color-deep-forest)] hover:bg-[var(--color-white)]'
                : 'bg-[var(--color-deep-forest)] text-[var(--color-warm-ivory)] hover:bg-[var(--color-deep-forest-hover)]'
            }`}
          >
            <span>{buttonLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
