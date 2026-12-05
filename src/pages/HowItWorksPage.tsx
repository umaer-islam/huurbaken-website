import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import interior768Avif from '@/assets/images/residential-interior-768.avif';
import interior1280Avif from '@/assets/images/residential-interior-1280.avif';
import interior768Webp from '@/assets/images/residential-interior-768.webp';
import interior1280Webp from '@/assets/images/residential-interior-1280.webp';
import { Container } from '@/components/Container';
import { PageMeta } from '@/components/PageMeta';
import { ResponsivePicture } from '@/components/ResponsivePicture';
import { Heading, Text } from '@/components/Typography';
import { EditorialReveal } from '@/components/motion/EditorialReveal';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { CTASection } from '@/sections/CTASection';
import { PageHeaderSection } from '@/sections/PageHeaderSection';

gsap.registerPlugin(ScrollTrigger);

interface StageItem {
  number: string;
  title: string;
  description: string;
}

export function HowItWorksPage() {
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();
  const stagesGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (stagesGridRef.current) {
        const cards =
          stagesGridRef.current.querySelectorAll<HTMLElement>('[data-stage-card]');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0.85, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: stagesGridRef.current,
                start: 'top 80%',
                once: true,
              },
            },
          );
        }
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  const stages = t('pages.howItWorks.stages', { returnObjects: true }) as StageItem[];
  const preparationItems = t('pages.howItWorks.preparationItems', {
    returnObjects: true,
  }) as string[];

  return (
    <>
      <PageMeta
        title={t('meta.howItWorks.title')}
        description={t('meta.howItWorks.description')}
      />

      <PageHeaderSection
        eyebrow={t('pages.howItWorks.eyebrow')}
        title={t('pages.howItWorks.title')}
        description={t('pages.howItWorks.description')}
      />

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24">
        <Container>
          <EditorialReveal className="max-w-2xl">
            <Heading as="h2" size="section">
              {t('pages.howItWorks.stagesTitle')}
            </Heading>
            <Text variant="lead" className="mt-4">
              {t('pages.howItWorks.stagesSubtitle')}
            </Text>
          </EditorialReveal>

          <div ref={stagesGridRef} className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {stages.map((stage) => (
              <div
                key={stage.number}
                data-stage-card
                className="rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)]/45 p-7"
              >
                <span className="font-[family-name:var(--font-serif)] text-2xl text-[var(--color-muted-gold-dark)]">
                  {stage.number}
                </span>
                <Heading as="h3" size="card" className="mt-2">
                  {stage.title}
                </Heading>
                <Text variant="small" className="mt-3">
                  {stage.description}
                </Text>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)] aspect-[4/3]">
                <ResponsivePicture
                  avifSrcSet={`${interior768Avif} 768w, ${interior1280Avif} 1280w`}
                  webpSrcSet={`${interior768Webp} 768w, ${interior1280Webp} 1280w`}
                  fallbackSrc={interior1280Webp}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt={t('pages.howItWorks.imageAlt')}
                />
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.08} className="lg:col-span-6">
              <Heading as="h2" size="section">
                {t('pages.howItWorks.preparationTitle')}
              </Heading>
              <Text variant="lead" className="mt-4">
                {t('pages.howItWorks.preparationDescription')}
              </Text>
              <ul className="mt-6 space-y-3.5">
                {preparationItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-deep-forest)]"
                      aria-hidden="true"
                    />
                    <span className="text-[var(--color-text-primary)]">{item}</span>
                  </li>
                ))}
              </ul>
            </EditorialReveal>
          </div>
        </Container>
      </section>

      <CTASection
        title={t('pages.howItWorks.ctaTitle')}
        description={t('pages.howItWorks.ctaDescription')}
        buttonLabel={t('pages.howItWorks.ctaButton')}
        buttonTo={toRoute('contact')}
        tone="forest"
      />
    </>
  );
}
export default HowItWorksPage;
