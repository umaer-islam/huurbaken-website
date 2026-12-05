import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';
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
import { FAQAccordion, type FAQItem } from '@/components/FAQAccordion';
import { PageMeta } from '@/components/PageMeta';
import { ResponsivePicture } from '@/components/ResponsivePicture';
import { Eyebrow, Heading, Text } from '@/components/Typography';
import { EditorialLink } from '@/components/motion/EditorialLink';
import { EditorialReveal } from '@/components/motion/EditorialReveal';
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
          { yPercent: -4, scale: 1.06 },
          {
            yPercent: 4,
            scale: 1.06,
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
                start: 'top 78%',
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
      number: '01',
      title: t('pages.home.principles.direct.title'),
      description: t('pages.home.principles.direct.description'),
    },
    {
      number: '02',
      title: t('pages.home.principles.clarity.title'),
      description: t('pages.home.principles.clarity.description'),
    },
    {
      number: '03',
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
  const trustSignals = t('pages.home.trustSignals', { returnObjects: true }) as string[];

  return (
    <>
      <PageMeta title={t('meta.home.title')} description={t('meta.home.description')} />

      {/* 1. Centered Minimal Editorial Hero */}
      <section className="relative overflow-x-clip border-b border-[var(--color-border-subtle)] pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <Container>
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            {/* Pill Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-border-strong)]/40 bg-[var(--color-white)]/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-deep-forest)] shadow-[0_2px_10px_rgba(23,59,50,0.04)]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-muted-gold)]"
              />
              <span>{t('pages.home.eyebrow')}</span>
            </motion.div>

            {/* Display Headline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-4xl"
            >
              <Heading
                as="h1"
                size="display"
                className="text-[clamp(2.4rem,1.7rem+3vw,4.25rem)] leading-[1.06] tracking-[-0.025em] text-[var(--color-deep-forest)]"
              >
                {t('pages.home.title')}
              </Heading>
            </motion.div>

            {/* Supporting Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-2xl"
            >
              <Text variant="lead">{t('pages.home.subtitle')}</Text>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
            >
              <ButtonLink to={toRoute('contact')} variant="primary" size="lg">
                <span>{t('pages.home.primaryCta')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                to={toRoute('howItWorks')}
                variant="secondary"
                size="lg"
                className="bg-[var(--color-white)]/80"
              >
                {t('pages.home.secondaryCta')}
              </ButtonLink>
            </motion.div>

            {/* Problem-Solving Trust Signals */}
            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[var(--color-text-secondary)]"
            >
              {trustSignals.map((signal) => (
                <li key={signal} className="inline-flex items-center gap-2">
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-muted-gold-dark)]"
                    aria-hidden="true"
                  />
                  <span>{signal}</span>
                </li>
              ))}
            </motion.ul>

            {/* Centered Architectural Showcase Frame with Restrained Ambient Glow */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-12 w-full sm:mt-16"
            >
              {/* Soft Muted Gold Editorial Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-56 w-[82%] -translate-x-1/2 rounded-full opacity-70 sm:h-72"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(199, 167, 122, 0.28) 0%, rgba(23, 59, 50, 0.08) 45%, transparent 72%)',
                }}
              />

              <div className="rounded-[22px] border border-[var(--color-border-strong)]/25 bg-[var(--color-white)]/75 p-2 shadow-[0_24px_60px_rgba(23,59,50,0.10)] sm:p-3">
                <div className="overflow-hidden rounded-[15px] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)] aspect-[16/10] sm:aspect-[16/9]">
                  <ResponsivePicture
                    avifSrcSet={`${heroBuilding768Avif} 768w, ${heroBuilding1280Avif} 1280w`}
                    webpSrcSet={`${heroBuilding768Webp} 768w, ${heroBuilding1280Webp} 1280w`}
                    fallbackSrc={heroBuilding1280Webp}
                    sizes="(min-width: 1024px) 1024px, 100vw"
                    alt={t('pages.home.heroImageAlt')}
                    priority
                  />
                </div>
                <div className="flex flex-col items-center justify-between gap-2 px-3 pt-3 pb-1 text-center sm:flex-row sm:px-4 sm:text-left">
                  <p className="font-[family-name:var(--font-serif)] text-sm sm:text-base text-[var(--color-deep-forest)]">
                    {t('pages.home.positioningStatement')}
                  </p>
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-muted-gold-dark)]">
                    {t('brand.descriptor')}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. Brand Introduction & Value Proposition (Asymmetric 4/8) */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-4">
              <Eyebrow>{t('pages.home.positioningEyebrow')}</Eyebrow>
              <Heading as="h2" size="section" className="mt-4">
                {t('pages.home.positioningTitle')}
              </Heading>
              <Text variant="lead" className="mt-4">
                {t('pages.home.positioningSubtitle')}
              </Text>
            </EditorialReveal>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-6">
              {principles.map((item, idx) => (
                <EditorialReveal
                  key={item.title}
                  delay={idx * 0.06}
                  className="border-t border-[var(--color-border-strong)] pt-6"
                >
                  <span className="font-[family-name:var(--font-sans)] text-[11px] font-semibold tracking-[0.18em] text-[var(--color-muted-gold-dark)]">
                    {item.number}
                  </span>
                  <Heading as="h3" size="card" className="mt-3">
                    {item.title}
                  </Heading>
                  <Text variant="small" className="mt-3">
                    {item.description}
                  </Text>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Property Types We Consider (Architectural Editorial Index) */}
      <section className="border-b border-[var(--color-border-subtle)] py-16 sm:py-24 lg:py-28">
        <Container>
          <EditorialReveal className="max-w-2xl">
            <Eyebrow>{t('pages.home.categoriesEyebrow')}</Eyebrow>
            <Heading as="h2" size="section" className="mt-4">
              {t('pages.home.categoriesTitle')}
            </Heading>
            <Text variant="lead" className="mt-4">
              {t('pages.home.categoriesSubtitle')}
            </Text>
          </EditorialReveal>

          <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {categories.map((category, index) => (
              <EditorialReveal
                key={category.title}
                delay={index * 0.05}
                className="flex items-start gap-6 border-t border-[var(--color-border-strong)]/60 pt-7"
              >
                <span className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl leading-none text-[var(--color-muted-gold-dark)]">
                  0{index + 1}
                </span>
                <div>
                  <Heading as="h3" size="card">
                    {category.title}
                  </Heading>
                  <Text variant="small" className="mt-2.5 max-w-md">
                    {category.description}
                  </Text>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Benefits of Direct Property Acquisition (Asymmetric Image + 2x2 List) */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>{t('pages.home.benefitsEyebrow')}</Eyebrow>
              <Heading as="h2" size="section" className="mt-4">
                {t('pages.home.benefitsTitle')}
              </Heading>
              <div className="mt-8 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)] aspect-[4/3] shadow-[0_10px_28px_rgba(23,59,50,0.06)]">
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

            <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:pl-6 lg:pt-10">
              {benefits.map((benefit, idx) => (
                <EditorialReveal
                  key={benefit.title}
                  delay={idx * 0.05}
                  className="border-t border-[var(--color-border-subtle)] pt-6"
                >
                  <Heading as="h3" size="sub">
                    {benefit.title}
                  </Heading>
                  <Text variant="small" className="mt-3">
                    {benefit.description}
                  </Text>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Four-Step Acquisition Process (GSAP ScrollTrigger Timeline) */}
      <section
        ref={processSectionRef}
        className="border-b border-[var(--color-border-subtle)] py-16 sm:py-24 lg:py-28"
      >
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>{t('pages.home.processEyebrow')}</Eyebrow>
              <Heading as="h2" size="section" className="mt-4">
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

          <div className="mt-14">
            <div
              ref={processLineRef}
              aria-hidden="true"
              className="mb-9 hidden h-[2px] w-full origin-left bg-[var(--color-muted-gold)] lg:block"
            />
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  data-process-step
                  className="border-t-2 border-[var(--color-deep-forest)] pt-5 lg:border-t-0 lg:pt-0"
                >
                  <span className="font-[family-name:var(--font-serif)] text-3xl text-[var(--color-muted-gold-dark)]">
                    {step.number}
                  </span>
                  <Heading as="h3" size="sub" className="mt-3">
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
      <section className="py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-4">
              <Eyebrow>{t('pages.home.faqEyebrow')}</Eyebrow>
              <Heading as="h2" size="section" className="mt-4">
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
