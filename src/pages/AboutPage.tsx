import { useTranslation } from 'react-i18next';
import heroBuilding768Avif from '@/assets/images/hero-building-768.avif';
import heroBuilding1280Avif from '@/assets/images/hero-building-1280.avif';
import heroBuilding768Webp from '@/assets/images/hero-building-768.webp';
import heroBuilding1280Webp from '@/assets/images/hero-building-1280.webp';
import { Container } from '@/components/Container';
import { PageMeta } from '@/components/PageMeta';
import { ResponsivePicture } from '@/components/ResponsivePicture';
import { Heading, Text } from '@/components/Typography';
import { EditorialReveal } from '@/components/motion/EditorialReveal';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { CTASection } from '@/sections/CTASection';
import { PageHeaderSection } from '@/sections/PageHeaderSection';

interface PillarItem {
  title: string;
  description: string;
}

export function AboutPage() {
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();

  const narrativeParagraphs = t('pages.about.narrativeParagraphs', {
    returnObjects: true,
  }) as string[];
  const pillars = t('pages.about.pillars', { returnObjects: true }) as PillarItem[];

  return (
    <>
      <PageMeta title={t('meta.about.title')} description={t('meta.about.description')} />

      <PageHeaderSection
        eyebrow={t('pages.about.eyebrow')}
        title={t('pages.about.title')}
        description={t('pages.about.description')}
      />

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-6">
              <Heading as="h2" size="section">
                {t('pages.about.narrativeTitle')}
              </Heading>
              <div className="mt-7 max-w-[65ch] space-y-5">
                {narrativeParagraphs.map((paragraph, idx) => (
                  <Text
                    key={paragraph}
                    variant={idx === 0 ? 'lead' : 'body'}
                    className={idx === 0 ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'}
                  >
                    {paragraph}
                  </Text>
                ))}
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)] aspect-[4/3] shadow-[0_10px_28px_rgba(23,59,50,0.06)]">
                <ResponsivePicture
                  avifSrcSet={`${heroBuilding768Avif} 768w, ${heroBuilding1280Avif} 1280w`}
                  webpSrcSet={`${heroBuilding768Webp} 768w, ${heroBuilding1280Webp} 1280w`}
                  fallbackSrc={heroBuilding1280Webp}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt={t('pages.about.imageAlt')}
                />
              </div>
            </EditorialReveal>
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-border-subtle)] py-16 sm:py-24 lg:py-28">
        <Container>
          <Heading as="h2" size="section">
            {t('pages.about.pillarsTitle')}
          </Heading>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {pillars.map((pillar, idx) => (
              <EditorialReveal
                key={pillar.title}
                delay={idx * 0.06}
                className="border-t border-[var(--color-border-strong)] pt-6"
              >
                <span className="font-[family-name:var(--font-sans)] text-[11px] font-semibold tracking-[0.18em] text-[var(--color-muted-gold-dark)]">
                  0{idx + 1}
                </span>
                <Heading as="h3" size="card" className="mt-3">
                  {pillar.title}
                </Heading>
                <Text variant="small" className="mt-3">
                  {pillar.description}
                </Text>
              </EditorialReveal>
            ))}
          </div>

          <div className="mt-16 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] border-l-4 border-l-[var(--color-muted-gold)] bg-[var(--color-white)] p-6 shadow-[0_6px_20px_rgba(23,59,50,0.04)] sm:p-8 max-w-3xl">
            <Heading as="h3" size="sub">
              {t('pages.about.noteTitle')}
            </Heading>
            <Text variant="small" className="mt-2.5">
              {t('pages.about.noteDescription')}
            </Text>
          </div>
        </Container>
      </section>

      <CTASection
        title={t('pages.home.ctaTitle')}
        description={t('pages.home.ctaDescription')}
        buttonLabel={t('pages.home.ctaButton')}
        buttonTo={toRoute('contact')}
        tone="forest"
      />
    </>
  );
}
export default AboutPage;
