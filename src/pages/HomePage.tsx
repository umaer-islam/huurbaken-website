import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import heroBuilding768Avif from '@/assets/images/hero-building-768.avif';
import heroBuilding1280Avif from '@/assets/images/hero-building-1280.avif';
import heroBuilding768Webp from '@/assets/images/hero-building-768.webp';
import heroBuilding1280Webp from '@/assets/images/hero-building-1280.webp';
import multifamily768Avif from '@/assets/images/multifamily-building-768.avif';
import multifamily1280Avif from '@/assets/images/multifamily-building-1280.avif';
import multifamily768Webp from '@/assets/images/multifamily-building-768.webp';
import multifamily1280Webp from '@/assets/images/multifamily-building-1280.webp';
import { Container } from '@/components/Container';
import { FAQAccordion, type FAQItem } from '@/components/FAQAccordion';
import { PageMeta } from '@/components/PageMeta';
import { ResponsivePicture } from '@/components/ResponsivePicture';
import { Eyebrow, Heading, Text } from '@/components/Typography';
import { EditorialLink } from '@/components/motion/EditorialLink';
import { EditorialReveal } from '@/components/motion/EditorialReveal';
import { EditorialTextReveal } from '@/components/motion/EditorialTextReveal';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { CTASection } from '@/sections/CTASection';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();

  const benefitsImageRef = useRef<HTMLImageElement>(null);
  const processSectionRef = useRef<HTMLElement>(null);
  const processLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (benefitsImageRef.current) {
        gsap.fromTo(
          benefitsImageRef.current,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: benefitsImageRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }

      if (processSectionRef.current) {
        const stepCards =
          processSectionRef.current.querySelectorAll<HTMLElement>('[data-process-step]');

        if (processLineRef.current) {
          gsap.fromTo(
            processLineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.9,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: processSectionRef.current,
                start: 'top 75%',
                once: true,
              },
            },
          );
        }

        if (stepCards.length > 0) {
          gsap.fromTo(
            stepCards,
            { opacity: 0.85, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: processSectionRef.current,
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
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Eyebrow>{t('pages.home.eyebrow')}</Eyebrow>
              </motion.div>

              <Heading as="h1" size="display" className="mt-4">
                <EditorialTextReveal text={t('pages.home.title')} />
              </Heading>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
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
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)] aspect-[4/3]">
                <ResponsivePicture
                  avifSrcSet={`${heroBuilding768Avif} 768w, ${heroBuilding1280Avif} 1280w`}
                  webpSrcSet={`${heroBuilding768Webp} 768w, ${heroBuilding1280Webp} 1280w`}
                  fallbackSrc={heroBuilding1280Webp}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt={t('pages.home.heroImageAlt')}
                  priority
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. Brand Positioning */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24">
        <Container>
          <EditorialReveal className="max-w-2xl">
            <Eyebrow>{t('pages.home.positioningEyebrow')}</Eyebrow>
            <Heading as="h2" size="section" className="mt-3">
              {t('pages.home.positioningTitle')}
            </Heading>
            <Text variant="lead" className="mt-4">
              {t('pages.home.positioningSubtitle')}
            </Text>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {principles.map((item, idx) => (
              <EditorialReveal
                key={item.title}
                delay={idx * 0.06}
                className="border-t border-[var(--color-border-strong)] pt-6"
              >
                <Heading as="h3" size="card">
                  {item.title}
                </Heading>
                <Text variant="small" className="mt-3">
                  {item.description}
                </Text>
              </EditorialReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Property Types We Consider */}
      <section className="border-b border-[var(--color-border-subtle)] py-16 sm:py-24">
        <Container>
          <EditorialReveal className="max-w-2xl">
            <Eyebrow>{t('pages.home.categoriesEyebrow')}</Eyebrow>
            <Heading as="h2" size="section" className="mt-3">
              {t('pages.home.categoriesTitle')}
            </Heading>
            <Text variant="lead" className="mt-4">
              {t('pages.home.categoriesSubtitle')}
            </Text>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <EditorialReveal
                key={category.title}
                delay={index * 0.05}
                className="flex flex-col justify-between rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-6 transition-colors duration-200 hover:border-[var(--color-border-strong)]"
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
              </EditorialReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Benefits of Direct Property Acquisition (GSAP subtle parallax on image) */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>{t('pages.home.benefitsEyebrow')}</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                {t('pages.home.benefitsTitle')}
              </Heading>
              <div className="mt-8 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)] aspect-[4/3]">
                <ResponsivePicture
                  imgRef={benefitsImageRef}
                  avifSrcSet={`${multifamily768Avif} 768w, ${multifamily1280Avif} 1280w`}
                  webpSrcSet={`${multifamily768Webp} 768w, ${multifamily1280Webp} 1280w`}
                  fallbackSrc={multifamily1280Webp}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  alt={t('pages.home.benefitsImageAlt')}
                  className="h-full w-full object-cover will-change-transform"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7 lg:pt-8">
              {benefits.map((benefit, idx) => (
                <EditorialReveal
                  key={benefit.title}
                  delay={idx * 0.05}
                  className="border-t border-[var(--color-border-subtle)] pt-5"
                >
                  <Heading as="h3" size="sub">
                    {benefit.title}
                  </Heading>
                  <Text variant="small" className="mt-2.5">
                    {benefit.description}
                  </Text>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Four-Step Acquisition Process (GSAP ScrollTrigger timeline) */}
      <section
        ref={processSectionRef}
        className="border-b border-[var(--color-border-subtle)] py-16 sm:py-24"
      >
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
            <EditorialLink to={toRoute('howItWorks')}>
              <span>{t('pages.home.processLink')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </EditorialLink>
          </div>

          <div className="mt-12">
            <div
              ref={processLineRef}
              aria-hidden="true"
              className="mb-8 hidden h-[2px] w-full origin-left bg-[var(--color-muted-gold)] lg:block"
            />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  data-process-step
                  className="border-t-2 border-[var(--color-deep-forest)] pt-5 lg:border-t-0 lg:pt-0"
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
            <EditorialReveal className="lg:col-span-4">
              <Eyebrow>{t('pages.home.faqEyebrow')}</Eyebrow>
              <Heading as="h2" size="section" className="mt-3">
                {t('pages.home.faqTitle')}
              </Heading>
              <div className="mt-6">
                <EditorialLink to={toRoute('faq')}>
                  <span>{t('pages.home.faqLink')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </EditorialLink>
              </div>
            </EditorialReveal>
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
