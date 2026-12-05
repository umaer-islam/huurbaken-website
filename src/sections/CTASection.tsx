import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/Button';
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
          ? 'bg-[var(--color-deep-forest)] py-20 sm:py-28 text-[var(--color-warm-ivory)]'
          : 'border-y border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)]/45 py-20 sm:py-28'
      }
    >
      <Container>
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {eyebrow && (
              <Eyebrow className={isForest ? 'text-[var(--color-muted-gold)]' : ''}>
                {eyebrow}
              </Eyebrow>
            )}
            <Heading
              as="h2"
              size="section"
              className={`mt-4 max-w-2xl ${isForest ? 'text-[var(--color-warm-ivory)]' : ''}`}
            >
              {title}
            </Heading>
            <Text
              variant="lead"
              className={`mt-4 max-w-xl ${isForest ? 'text-[var(--color-warm-ivory)]/80' : ''}`}
            >
              {description}
            </Text>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <ButtonLink
              to={buttonTo}
              variant={isForest ? 'inverse' : 'primary'}
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
