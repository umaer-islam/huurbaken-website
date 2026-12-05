import { useTranslation } from 'react-i18next';
import heroBuildingImg from '@/assets/images/hero-building.jpg';
import { Container } from '@/components/Container';
import { PageMeta } from '@/components/PageMeta';
import { Heading, Text } from '@/components/Typography';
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

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Heading as="h2" size="section">
                {t('pages.about.narrativeTitle')}
              </Heading>
              <div className="mt-6 space-y-5">
                {narrativeParagraphs.map((paragraph) => (
                  <Text key={paragraph} variant="body" className="text-[var(--color-text-secondary)]">
                    {paragraph}
                  </Text>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)] aspect-[4/3]">
                <img
                  src={heroBuildingImg}
                  alt={t('pages.about.imageAlt')}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-border-subtle)] py-16 sm:py-24">
        <Container>
          <Heading as="h2" size="section">
            {t('pages.about.pillarsTitle')}
          </Heading>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="border-t border-[var(--color-border-strong)] pt-6"
              >
                <Heading as="h3" size="card">
                  {pillar.title}
                </Heading>
                <Text variant="small" className="mt-3">
                  {pillar.description}
                </Text>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-6 sm:p-8">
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
