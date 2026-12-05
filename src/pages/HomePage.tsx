import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import heroBuildingImg from '@/assets/images/hero-building.jpg';
import multifamilyBuildingImg from '@/assets/images/multifamily-building.jpg';
import { Container } from '@/components/Container';
import { FAQAccordion, type FAQItem } from '@/components/FAQAccordion';
import { PageMeta } from '@/components/PageMeta';
import { Eyebrow, Heading, Text } from '@/components/Typography';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { CTASection } from '@/sections/CTASection';

export function HomePage() {
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();

  const principles = [
    {
      title: t('pages.home.principles.direct.title'),
      description: t('pages.home.principles.direct.description'),
    },
    {
      title: t('pages.home.principles.clarity.title'),
      description: t('pages.home.principles.clarity.description'),
    },
    {
      title: t('pages.home.principles.understanding.title'),
      description: t('pages.home.principles.understanding.description'),
    },
  ];

  const categories = [
    {
      title: t('pages.home.categories.apartment.title'),
      description: t('pages.home.categories.apartment.description'),
    },
    {
      title: t('pages.home.categories.multiFamily.title'),
      description: t('pages.home.categories.multiFamily.description'),
    },
    {
      title: t('pages.home.categories.portfolio.title'),
      description: t('pages.home.categories.portfolio.description'),
    },
    {
      title: t('pages.home.categories.inherited.title'),
      description: t('pages.home.categories.inherited.description'),
    },
  ];

  const benefits = [
    {
      title: t('pages.home.benefits.tenancies.title'),
      description: t('pages.home.benefits.tenancies.description'),
    },
    {
      title: t('pages.home.benefits.singleCounterparty.title'),
      description: t('pages.home.benefits.singleCounterparty.description'),
    },
    {
      title: t('pages.home.benefits.reducedEffort.title'),
      description: t('pages.home.benefits.reducedEffort.description'),
    },
    {
      title: t('pages.home.benefits.clearNegotiation.title'),
      description: t('pages.home.benefits.clearNegotiation.description'),
    },
  ];

  const steps = [
    {
      number: t('pages.home.steps.step1.number'),
      title: t('pages.home.steps.step1.title'),
      description: t('pages.home.steps.step1.description'),
    },
    {
      number: t('pages.home.steps.step2.number'),
      title: t('pages.home.steps.step2.title'),
      description: t('pages.home.steps.step2.description'),
    },
    {
      number: t('pages.home.steps.step3.number'),
      title: t('pages.home.steps.step3.title'),
      description: t('pages.home.steps.step3.description'),
    },
    {
      number: t('pages.home.steps.step4.number'),
      title: t('pages.home.steps.step4.title'),
      description: t('pages.home.steps.step4.description'),
    },
  ];

  const faqPreview = t('pages.home.faqPreview', { returnObjects: true }) as FAQItem[];

  return (
    <>
      <PageMeta title={t('meta.home.title')} description={t('meta.home.description')} />

      {/* 1. Architectural Editorial Hero */}
      <section className="border-b border-[var(--color-border-subtle)] py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <Eyebrow>{t('pages.home.eyebrow')}</Eyebrow>
              <Heading as="h1" size="display" className="mt-4">
                {t('pages.home.title')}
              </Heading>
              <Text variant="lead" className="mt-6 max-w-xl">
                {t('pages.home.subtitle')}
              </Text>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={toRoute('contact')}
                  className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-deep-forest)] px-6 py-3.5 text-sm font-medium text-[var(--color-warm-ivory)] transition-colors hover:bg-[var(--color-deep-forest-hover)]"
                >
                  <span>{t('pages.home.primaryCta')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={toRoute('howItWorks')}
                  className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-transparent px-6 py-3.5 text-sm font-medium text-[var(--color-deep-forest)] transition-colors hover:bg-[var(--color-warm-ivory-muted)]"
                >
                  {t('pages.home.secondaryCta')}
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)] aspect-[4/3]">
                <img
                  src={heroBuildingImg}
                  alt={t('pages.home.heroImageAlt')}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. Brand Positioning */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>{t('pages.home.positioningEyebrow')}</Eyebrow>
            <Heading as="h2" size="section" className="mt-3">
              {t('pages.home.positioningTitle')}
            </Heading>
            <Text variant="lead" className="mt-4">
              {t('pages.home.positioningSubtitle')}
            </Text>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {principles.map((item) => (
              <div
                key={item.title}
                className="border-t border-[var(--color-border-strong)] pt-6"
              >
                <Heading as="h3" size="card">
                  {item.title}
                </Heading>
                <Text variant="small" className="mt-3">
                  {item.description}
                </Text>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Property Types We Consider */}
      <section className="border-b border-[var(--color-border-subtle)] py-16 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>{t('pages.home.categoriesEyebrow')}</Eyebrow>
            <Heading as="h2" size="section" className="mt-3">
              {t('pages.home.categoriesTitle')}
            </Heading>
            <Text variant="lead" className="mt-4">
              {t('pages.home.categoriesSubtitle')}
            </Text>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <div
                key={category.title}
                className="flex flex-col justify-between rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-6"
              >
                <div>
                  <span className="font-[family-name:var(--font-sans)] text-xs font-semibold tracking-[0.16em] text-[var(--color-muted-gold-dark)]">
                    0{index + 1}
                  </span>
                  <Heading as="h3" size="card" className="mt-3">
                    {category.title}
                  </Heading>
                  <Text variant="small" className="mt-3">
                    {category.description}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Benefits of Direct Property Acquisition */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>{t('pages.home.benefitsEyebrow')}</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                {t('pages.home.benefitsTitle')}
              </Heading>
              <div className="mt-8 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)] aspect-[4/3]">
                <img
                  src={multifamilyBuildingImg}
                  alt={t('pages.home.benefitsImageAlt')}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7 lg:pt-8">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="border-t border-[var(--color-border-subtle)] pt-5"
                >
                  <Heading as="h3" size="sub">
                    {benefit.title}
                  </Heading>
                  <Text variant="small" className="mt-2.5">
                    {benefit.description}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Four-Step Acquisition Process */}
      <section className="border-b border-[var(--color-border-subtle)] py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>{t('pages.home.processEyebrow')}</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                {t('pages.home.processTitle')}
              </Heading>
              <Text variant="lead" className="mt-4">
                {t('pages.home.processSubtitle')}
              </Text>
            </div>
            <Link
              to={toRoute('howItWorks')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-deep-forest)] underline decoration-[var(--color-muted-gold)] underline-offset-8 hover:opacity-80"
            >
              <span>{t('pages.home.processLink')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="border-t-2 border-[var(--color-deep-forest)] pt-5"
              >
                <span className="font-[family-name:var(--font-serif)] text-2xl text-[var(--color-muted-gold-dark)]">
                  {step.number}
                </span>
                <Heading as="h3" size="sub" className="mt-2">
                  {step.title}
                </Heading>
                <Text variant="small" className="mt-2.5">
                  {step.description}
                </Text>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Property Owner CTA */}
      <CTASection
        eyebrow={t('pages.home.ctaEyebrow')}
        title={t('pages.home.ctaTitle')}
        description={t('pages.home.ctaDescription')}
        buttonLabel={t('pages.home.ctaButton')}
        buttonTo={toRoute('contact')}
        tone="forest"
      />

      {/* 7. FAQ Preview */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>{t('pages.home.faqEyebrow')}</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                {t('pages.home.faqTitle')}
              </Heading>
              <Link
                to={toRoute('faq')}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-deep-forest)] underline decoration-[var(--color-muted-gold)] underline-offset-8 hover:opacity-80"
              >
                <span>{t('pages.home.faqLink')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={faqPreview} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
export default HomePage;
