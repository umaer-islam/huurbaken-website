import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, MinusCircle } from 'lucide-react';
import heroBuilding768Avif from '@/assets/images/hero-building-768.avif';
import heroBuilding1280Avif from '@/assets/images/hero-building-1280.avif';
import heroBuilding768Webp from '@/assets/images/hero-building-768.webp';
import heroBuilding1280Webp from '@/assets/images/hero-building-1280.webp';
import multifamily768Avif from '@/assets/images/multifamily-building-768.avif';
import multifamily1280Avif from '@/assets/images/multifamily-building-1280.avif';
import multifamily768Webp from '@/assets/images/multifamily-building-768.webp';
import multifamily1280Webp from '@/assets/images/multifamily-building-1280.webp';
import { ButtonLink } from '@/components/Button';
import { Container } from '@/components/Container';
import { PageMeta } from '@/components/PageMeta';
import { ResponsivePicture } from '@/components/ResponsivePicture';
import { Eyebrow, Heading, Text } from '@/components/Typography';
import { EditorialReveal } from '@/components/motion/EditorialReveal';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { CTASection } from '@/sections/CTASection';

interface ProblemItem {
  number: string;
  title: string;
  challenge: string;
  solution: string;
}

interface AudienceItem {
  title: string;
  description: string;
}

interface PillarItem {
  title: string;
  description: string;
}

export function AboutPage() {
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();

  const problems = t('pages.about.problems', { returnObjects: true }) as ProblemItem[];
  const audiences = t('pages.about.audiences', { returnObjects: true }) as AudienceItem[];
  const pillars = t('pages.about.pillars', { returnObjects: true }) as PillarItem[];

  return (
    <>
      <PageMeta title={t('meta.about.title')} description={t('meta.about.description')} />

      {/* 1. Centered Minimal Editorial Header + Architectural Showcase */}
      <section className="border-b border-[var(--color-border-subtle)] pt-14 pb-16 sm:pt-20 sm:pb-24">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-border-strong)]/40 bg-[var(--color-white)]/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-deep-forest)] shadow-[0_2px_10px_rgba(23,59,50,0.04)]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-muted-gold)]"
              />
              <span>{t('pages.about.eyebrow')}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6"
            >
              <Heading as="h1" size="page" className="text-[var(--color-deep-forest)]">
                {t('pages.about.title')}
              </Heading>
              <Text variant="lead" className="mx-auto mt-5 max-w-2xl">
                {t('pages.about.description')}
              </Text>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 w-full sm:mt-14"
            >
              <div className="rounded-[22px] border border-[var(--color-border-strong)]/25 bg-[var(--color-white)]/75 p-2 shadow-[0_20px_50px_rgba(23,59,50,0.08)] sm:p-3">
                <div className="overflow-hidden rounded-[15px] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)] aspect-[16/9]">
                  <ResponsivePicture
                    avifSrcSet={`${heroBuilding768Avif} 768w, ${heroBuilding1280Avif} 1280w`}
                    webpSrcSet={`${heroBuilding768Webp} 768w, ${heroBuilding1280Webp} 1280w`}
                    fallbackSrc={heroBuilding1280Webp}
                    sizes="(min-width: 1024px) 960px, 100vw"
                    alt={t('pages.about.imageAlt')}
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. Real-World Owner Problems & How Huurbaken Solves Them */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24 lg:py-28">
        <Container>
          <EditorialReveal className="max-w-2xl">
            <Eyebrow>{t('pages.about.problemEyebrow')}</Eyebrow>
            <Heading as="h2" size="section" className="mt-4">
              {t('pages.about.problemTitle')}
            </Heading>
            <Text variant="lead" className="mt-4">
              {t('pages.about.problemSubtitle')}
            </Text>
          </EditorialReveal>

          <div className="mt-14 space-y-6">
            {problems.map((item, idx) => (
              <EditorialReveal
                key={item.number}
                delay={idx * 0.05}
                className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)]/35 p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
                  <div className="lg:col-span-4">
                    <span className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl text-[var(--color-muted-gold-dark)]">
                      {item.number}
                    </span>
                    <Heading as="h3" size="card" className="mt-2">
                      {item.title}
                    </Heading>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
                    <div className="rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-5">
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal-muted)]">
                        <MinusCircle className="h-3.5 w-3.5 shrink-0 text-[var(--color-charcoal-muted)]/70" aria-hidden="true" />
                        <span>{t('pages.about.challengeLabel')}</span>
                      </div>
                      <Text variant="small" className="mt-3">
                        {item.challenge}
                      </Text>
                    </div>

                    <div className="rounded-[var(--radius-sm)] border border-[var(--color-border-strong)]/40 bg-[var(--color-deep-forest)]/[0.03] p-5">
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-deep-forest)]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--color-deep-forest)]" aria-hidden="true" />
                        <span>{t('pages.about.approachLabel')}</span>
                      </div>
                      <Text variant="small" className="mt-3 text-[var(--color-text-primary)]">
                        {item.solution}
                      </Text>
                    </div>
                  </div>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Who We Work With (Asymmetric Image + Owner Profiles) */}
      <section className="border-b border-[var(--color-border-subtle)] py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-5">
              <Eyebrow>{t('pages.about.audienceEyebrow')}</Eyebrow>
              <Heading as="h2" size="section" className="mt-4">
                {t('pages.about.audienceTitle')}
              </Heading>
              <Text variant="lead" className="mt-4">
                {t('pages.about.audienceSubtitle')}
              </Text>

              <div className="mt-8 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)] aspect-[4/3] shadow-[0_12px_32px_rgba(23,59,50,0.06)]">
                <ResponsivePicture
                  avifSrcSet={`${multifamily768Avif} 768w, ${multifamily1280Avif} 1280w`}
                  webpSrcSet={`${multifamily768Webp} 768w, ${multifamily1280Webp} 1280w`}
                  fallbackSrc={multifamily1280Webp}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  alt={t('pages.about.secondaryImageAlt')}
                />
              </div>
            </EditorialReveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7 lg:pl-6 lg:pt-4">
              {audiences.map((audience, idx) => (
                <EditorialReveal
                  key={audience.title}
                  delay={idx * 0.05}
                  className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-6 shadow-[0_4px_16px_rgba(23,59,50,0.03)]"
                >
                  <div>
                    <span className="font-[family-name:var(--font-sans)] text-[11px] font-semibold tracking-[0.18em] text-[var(--color-muted-gold-dark)]">
                      0{idx + 1}
                    </span>
                    <Heading as="h3" size="sub" className="mt-3">
                      {audience.title}
                    </Heading>
                    <Text variant="small" className="mt-2.5">
                      {audience.description}
                    </Text>
                  </div>
                </EditorialReveal>
              ))}

              <EditorialReveal
                delay={0.2}
                className="sm:col-span-2 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--color-border-strong)]/35 bg-[var(--color-white)] p-6 sm:flex-row sm:items-center"
              >
                <Text variant="small" className="max-w-md text-[var(--color-text-primary)]">
                  {t('pages.howItWorks.ctaDescription')}
                </Text>
                <ButtonLink to={toRoute('howItWorks')} variant="secondary" size="md" className="shrink-0">
                  <span>{t('pages.home.secondaryCta')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </EditorialReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Commitments & Transparency Notice */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24 lg:py-28">
        <Container>
          <EditorialReveal className="max-w-2xl">
            <Eyebrow>{t('pages.about.pillarsEyebrow')}</Eyebrow>
            <Heading as="h2" size="section" className="mt-4">
              {t('pages.about.pillarsTitle')}
            </Heading>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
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

          <div className="mt-16 max-w-3xl rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] border-l-4 border-l-[var(--color-muted-gold)] bg-[var(--color-warm-ivory)]/45 p-6 sm:p-8">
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
        eyebrow={t('pages.home.ctaEyebrow')}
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
