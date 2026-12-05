import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, CheckCircle2, MapPin, MinusCircle } from 'lucide-react';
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
import { PropertyInquiryForm } from '@/components/PropertyInquiryForm';
import { ResponsivePicture } from '@/components/ResponsivePicture';
import { Eyebrow, Heading, Text } from '@/components/Typography';
import { EditorialLink } from '@/components/motion/EditorialLink';
import { EditorialReveal } from '@/components/motion/EditorialReveal';
import CircularText from '@/components/ui/CircularText';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';

interface ComparisonRow {
  topic: string;
  direct: string;
  traditional: string;
}

interface CriteriaSpec {
  label: string;
  value: string;
  detail: string;
}

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();
  const [selectedRegion, setSelectedRegion] = useState<string>('');

  const benefitsImageRef = useRef<HTMLImageElement>(null);
  const processSectionRef = useRef<HTMLElement>(null);
  const processLineRef = useRef<HTMLDivElement>(null);
  const quickFormSectionRef = useRef<HTMLElement>(null);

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
  const comparisonRows = t('pages.home.comparison.rows', {
    returnObjects: true,
  }) as ComparisonRow[];
  const criteriaSpecs = t('pages.home.criteria.specs', {
    returnObjects: true,
  }) as CriteriaSpec[];
  const regions = t('pages.home.criteria.regions', { returnObjects: true }) as string[];
  const quickFormHighlights = t('pages.home.quickForm.highlights', {
    returnObjects: true,
  }) as string[];

  const handleSelectRegion = (region: string) => {
    setSelectedRegion(region);
    quickFormSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageMeta title={t('meta.home.title')} description={t('meta.home.description')} />

      {/* 1. Centered Modern Editorial Hero (Sonarly-inspired composition) */}
      <section className="relative overflow-x-clip border-b border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
        <Container>
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            {/* Brand Emblem Pill Badge */}
            <motion.div
              initial={{ opacity: 0.96, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--color-border-strong)]/35 bg-[var(--color-white)]/90 px-4 py-2 shadow-[0_2px_10px_rgba(23,59,50,0.04)]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 500 281.65"
                className="h-4 w-auto shrink-0"
                aria-hidden="true"
              >
                <path
                  fill="var(--color-muted-gold)"
                  d="M7.24,277.1c58.85-21.77,119.18-32.93,180.72-37.73,104.1-8.13,205.95,2.85,304.8,37.46-161.59-29.73-323.15-30.06-485.53.27Z"
                />
                <path
                  fill="var(--color-deep-forest)"
                  d="M212.04,93.73c-9.66,6.12-18.27,11.53-26.83,17.01-27.22,17.41-54.38,34.89-81.67,52.19-3.5,2.22-5.02,4.58-4.97,8.88.24,21.34.03,42.68.18,64.02.03,3.73-.93,5.49-4.87,6.07-9.13,1.33-18.2,3.11-27.8,4.8-.2-1.56-.51-2.86-.51-4.16-.03-30.47-.09-60.93.11-91.39.01-1.99,1.56-4.74,3.24-5.83,56.37-36.38,112.84-72.61,169.3-108.84,1.68-1.08,3.41-2.06,5.94-3.58.16,2.56.38,4.44.38,6.32.02,31.08.09,62.17-.09,93.25-.03,4.3,1.08,6.98,4.8,9.46,17.64,11.72,35.02,23.83,52.59,35.64,2.75,1.85,3.91,3.85,3.87,7.17-.16,13.61-.16,27.22-.04,40.82.03,3.62-1.19,4.85-4.87,4.63-9.87-.59-19.75-.93-29.64-1.21-3.76-.11-5.46-1.36-5.32-5.5.27-8.34-.1-16.7.08-25.05.07-3.31-1.05-5.35-3.78-7.24-15.4-10.62-30.61-21.51-46.03-32.09-3.08-2.11-4.11-4.46-4.08-8.04.12-16.7.04-33.4.02-50.1,0-1.99,0-3.98,0-7.22Z"
                />
                <path
                  fill="var(--color-muted-gold)"
                  d="M267.05,3.84c11.2,7.5,21.61,14.42,31.96,21.42,15.1,10.22,30.12,20.59,45.29,30.71,2.92,1.95,4.03,4.09,4.02,7.58-.07,54.42-.02,108.83-.01,163.25,0,6.16-.07,6.25-6.23,5.85-5.7-.37-11.38-1.09-17.08-1.36-3.29-.16-3.9-1.55-3.88-4.66.11-16.84-.12-33.69-.08-50.54,0-2.99-1.08-4.72-3.53-6.37-15.76-10.63-31.38-21.46-47.13-32.11-2.54-1.72-3.79-3.58-3.78-6.77.07-40.81.02-81.62.02-122.44,0-1.19.22-2.37.44-4.56Z"
                />
                <path
                  fill="var(--color-deep-forest)"
                  d="M365.92,235.43V91.57c1.92,1.08,3.38,1.74,4.68,2.64,19.33,13.33,38.67,26.64,57.89,40.12,1.37.96,2.66,3.16,2.67,4.79.16,34.46.13,68.92.12,103.37,0,1.04-.26,2.09-.43,3.39-21.63-3.49-43.04-6.93-64.92-10.46Z"
                />
              </svg>
              <span className="text-xs font-medium tracking-[0.04em] text-[var(--color-deep-forest)] sm:text-sm">
                {t('pages.home.eyebrow')}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0.96, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 max-w-4xl"
            >
              <Heading
                as="h1"
                size="display"
                className="text-[clamp(2.5rem,1.8rem+3.2vw,4.35rem)] leading-[1.06] tracking-[-0.025em] text-[var(--color-deep-forest)]"
              >
                {t('pages.home.title')}
              </Heading>
            </motion.div>

            {/* Subheading */}
            <motion.div
              initial={{ opacity: 0.96, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 max-w-2xl"
            >
              <Text variant="lead">{t('pages.home.subtitle')}</Text>
            </motion.div>

            {/* Pill CTA Buttons */}
            <motion.div
              initial={{ opacity: 0.96, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 flex flex-wrap items-center justify-center gap-3.5"
            >
              <ButtonLink
                to={toRoute('contact')}
                variant="primary"
                size="lg"
                className="rounded-full px-7"
              >
                <span>{t('pages.home.primaryCta')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                to={toRoute('howItWorks')}
                variant="secondary"
                size="lg"
                className="rounded-full bg-[var(--color-white)]/85 px-7"
              >
                {t('pages.home.secondaryCta')}
              </ButtonLink>
            </motion.div>

            {/* Hint / Positioning Text */}
            <motion.p
              initial={{ opacity: 0.96 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="mb-5 text-sm font-medium text-[var(--color-charcoal-muted)]"
            >
              {t('pages.home.positioningStatement')}
            </motion.p>

            {/* Concise Trust Signals */}
            <motion.ul
              initial={{ opacity: 0.96 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="mb-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[var(--color-charcoal-muted)]"
            >
              {trustSignals.map((signal) => (
                <li key={signal} className="inline-flex items-center gap-1.5">
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-muted-gold-dark)]"
                    aria-hidden="true"
                  />
                  <span>{signal}</span>
                </li>
              ))}
            </motion.ul>

            {/* Centered Media Container with Brand Gradient Glow */}
            <motion.div
              initial={{ opacity: 0.96, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl"
            >
              {/* Interactive React Bits CircularText Architectural Seal */}
              <div
                className="absolute -top-9 right-2 z-20 origin-top-right scale-[0.72] rounded-full border border-[var(--color-muted-gold)]/45 bg-[var(--color-deep-forest)] p-2 shadow-[0_18px_40px_rgba(23,59,50,0.28)] sm:-top-11 sm:right-3 sm:scale-[0.84] md:-top-14 md:-right-3 md:scale-100 lg:-top-16 lg:-right-10"
                title={t('pages.home.eyebrow')}
              >
                <CircularText
                  text={t('pages.home.circularSeal')}
                  onHover="speedUp"
                  direction="clockwise"
                  spinDuration={22}
                  size={128}
                  fontSize={10}
                  fontWeight={600}
                  color="#F4F0E7"
                  ring
                  ringColor="rgba(199, 167, 122, 0.5)"
                  draggable
                  hoverTilt={18}
                  className="tracking-[0.06em]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 500 281.65"
                    className="h-7 w-auto"
                    aria-hidden="true"
                  >
                    <path
                      fill="#C7A77A"
                      d="M7.24,277.1c58.85-21.77,119.18-32.93,180.72-37.73,104.1-8.13,205.95,2.85,304.8,37.46-161.59-29.73-323.15-30.06-485.53.27Z"
                    />
                    <path
                      fill="#F4F0E7"
                      d="M212.04,93.73c-9.66,6.12-18.27,11.53-26.83,17.01-27.22,17.41-54.38,34.89-81.67,52.19-3.5,2.22-5.02,4.58-4.97,8.88.24,21.34.03,42.68.18,64.02.03,3.73-.93,5.49-4.87,6.07-9.13,1.33-18.2,3.11-27.8,4.8-.2-1.56-.51-2.86-.51-4.16-.03-30.47-.09-60.93.11-91.39.01-1.99,1.56-4.74,3.24-5.83,56.37-36.38,112.84-72.61,169.3-108.84,1.68-1.08,3.41-2.06,5.94-3.58.16,2.56.38,4.44.38,6.32.02,31.08.09,62.17-.09,93.25-.03,4.3,1.08,6.98,4.8,9.46,17.64,11.72,35.02,23.83,52.59,35.64,2.75,1.85,3.91,3.85,3.87,7.17-.16,13.61-.16,27.22-.04,40.82.03,3.62-1.19,4.85-4.87,4.63-9.87-.59-19.75-.93-29.64-1.21-3.76-.11-5.46-1.36-5.32-5.5.27-8.34-.1-16.7.08-25.05.07-3.31-1.05-5.35-3.78-7.24-15.4-10.62-30.61-21.51-46.03-32.09-3.08-2.11-4.11-4.46-4.08-8.04.12-16.7.04-33.4.02-50.1,0-1.99,0-3.98,0-7.22Z"
                    />
                    <path
                      fill="#C7A77A"
                      d="M267.05,3.84c11.2,7.5,21.61,14.42,31.96,21.42,15.1,10.22,30.12,20.59,45.29,30.71,2.92,1.95,4.03,4.09,4.02,7.58-.07,54.42-.02,108.83-.01,163.25,0,6.16-.07,6.25-6.23,5.85-5.7-.37-11.38-1.09-17.08-1.36-3.29-.16-3.9-1.55-3.88-4.66.11-16.84-.12-33.69-.08-50.54,0-2.99-1.08-4.72-3.53-6.37-15.76-10.63-31.38-21.46-47.13-32.11-2.54-1.72-3.79-3.58-3.78-6.77.07-40.81.02-81.62.02-122.44,0-1.19.22-2.37.44-4.56Z"
                    />
                    <path
                      fill="#F4F0E7"
                      d="M365.92,235.43V91.57c1.92,1.08,3.38,1.74,4.68,2.64,19.33,13.33,38.67,26.64,57.89,40.12,1.37.96,2.66,3.16,2.67,4.79.16,34.46.13,68.92.12,103.37,0,1.04-.26,2.09-.43,3.39-21.63-3.49-43.04-6.93-64.92-10.46Z"
                    />
                  </svg>
                </CircularText>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl opacity-45 blur-3xl"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(23, 59, 50, 0.28) 0%, rgba(199, 167, 122, 0.38) 55%, rgba(23, 59, 50, 0.18) 100%)',
                }}
              />
              <div className="overflow-hidden rounded-2xl border border-[var(--color-border-strong)]/20 bg-[var(--color-white)] p-2 shadow-[0_24px_60px_rgba(23,59,50,0.14)]">
                <div className="overflow-hidden rounded-xl bg-[var(--color-warm-ivory-muted)] aspect-[16/10] sm:aspect-[16/9]">
                  <ResponsivePicture
                    avifSrcSet={`${heroBuilding768Avif} 768w, ${heroBuilding1280Avif} 1280w`}
                    webpSrcSet={`${heroBuilding768Webp} 768w, ${heroBuilding1280Webp} 1280w`}
                    fallbackSrc={heroBuilding1280Webp}
                    sizes="(min-width: 1024px) 896px, 100vw"
                    alt={t('pages.home.heroImageAlt')}
                    priority
                  />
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

      {/* 5. Direct vs. Traditional Open-Market Comparison */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)] py-16 sm:py-24 lg:py-28">
        <Container>
          <EditorialReveal className="max-w-3xl">
            <Eyebrow>{t('pages.home.comparison.eyebrow')}</Eyebrow>
            <Heading as="h2" size="section" className="mt-4">
              {t('pages.home.comparison.title')}
            </Heading>
            <Text variant="lead" className="mt-4">
              {t('pages.home.comparison.subtitle')}
            </Text>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="mt-12">
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-strong)]/25 bg-[var(--color-white)] shadow-[0_14px_40px_rgba(23,59,50,0.06)]">
              {/* Desktop Table Header */}
              <div className="hidden grid-cols-12 border-b border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)]/60 text-xs font-semibold uppercase tracking-[0.14em] md:grid">
                <div className="col-span-3 px-6 py-4 text-[var(--color-charcoal-muted)]">
                  {t('pages.home.comparison.colTopic')}
                </div>
                <div className="col-span-5 border-x border-[var(--color-border-subtle)] bg-[var(--color-deep-forest)] px-6 py-4 text-[var(--color-warm-ivory)]">
                  {t('pages.home.comparison.colDirect')}
                </div>
                <div className="col-span-4 px-6 py-4 text-[var(--color-charcoal-muted)]">
                  {t('pages.home.comparison.colTraditional')}
                </div>
              </div>

              <div className="divide-y divide-[var(--color-border-subtle)]">
                {comparisonRows.map((row) => (
                  <div
                    key={row.topic}
                    className="grid grid-cols-1 md:grid-cols-12"
                  >
                    <div className="px-6 pt-5 pb-2 md:col-span-3 md:flex md:items-center md:py-5">
                      <span className="font-[family-name:var(--font-serif)] text-lg text-[var(--color-deep-forest)]">
                        {row.topic}
                      </span>
                    </div>

                    <div className="mx-4 mb-3 rounded-[var(--radius-sm)] border border-[var(--color-deep-forest)]/15 bg-[var(--color-deep-forest)]/[0.045] p-4 md:col-span-5 md:mx-0 md:mb-0 md:rounded-none md:border-y-0 md:border-x md:border-[var(--color-border-subtle)] md:px-6 md:py-5">
                      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-deep-forest)] md:hidden">
                        {t('pages.home.comparison.colDirect')}
                      </p>
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-deep-forest)]"
                          aria-hidden="true"
                        />
                        <p className="text-sm leading-relaxed font-medium text-[var(--color-text-primary)]">
                          {row.direct}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pt-1 pb-5 md:col-span-4 md:py-5">
                      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal-muted)] md:hidden">
                        {t('pages.home.comparison.colTraditional')}
                      </p>
                      <div className="flex items-start gap-2.5">
                        <MinusCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-charcoal-muted)]/60"
                          aria-hidden="true"
                        />
                        <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {row.traditional}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>
        </Container>
      </section>

      {/* 6. Four-Step Acquisition Process (GSAP ScrollTrigger Timeline) */}
      <section
        ref={processSectionRef}
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] py-16 sm:py-24 lg:py-28"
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

      {/* 7. German Acquisition Profile & Interactive Regional Focus */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)] py-16 sm:py-24 lg:py-28">
        <Container>
          <EditorialReveal className="max-w-3xl">
            <Eyebrow>{t('pages.home.criteria.eyebrow')}</Eyebrow>
            <Heading as="h2" size="section" className="mt-4">
              {t('pages.home.criteria.title')}
            </Heading>
            <Text variant="lead" className="mt-4">
              {t('pages.home.criteria.subtitle')}
            </Text>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {criteriaSpecs.map((spec, idx) => (
              <EditorialReveal
                key={spec.label}
                delay={idx * 0.05}
                className="flex flex-col rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-6 shadow-[0_6px_22px_rgba(23,59,50,0.04)]"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted-gold-dark)]">
                  {spec.label}
                </span>
                <h3 className="mt-2.5 font-[family-name:var(--font-serif)] text-xl leading-snug text-[var(--color-deep-forest)]">
                  {spec.value}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {spec.detail}
                </p>
              </EditorialReveal>
            ))}
          </div>

          <EditorialReveal
            delay={0.12}
            className="mt-10 rounded-[var(--radius-md)] border border-[var(--color-border-strong)]/25 bg-[var(--color-white)] p-6 sm:p-8"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <MapPin
                  className="h-4 w-4 text-[var(--color-muted-gold-dark)]"
                  aria-hidden="true"
                />
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-deep-forest)]">
                  {t('pages.home.criteria.regionsTitle')}
                </h3>
              </div>
              <p className="text-xs text-[var(--color-charcoal-muted)]">
                {t('pages.home.criteria.regionsHint')}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {regions.map((region) => {
                const isSelected = selectedRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => handleSelectRegion(region)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm cursor-pointer ${
                      isSelected
                        ? 'border-[var(--color-deep-forest)] bg-[var(--color-deep-forest)] text-[var(--color-warm-ivory)] shadow-xs'
                        : 'border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)]/60 text-[var(--color-deep-forest)] hover:border-[var(--color-deep-forest)] hover:bg-[var(--color-white)]'
                    }`}
                  >
                    <span>{region}</span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </EditorialReveal>
        </Container>
      </section>

      {/* 8. Direct Homepage Lead Capture / Quick Assessment Form */}
      <section
        id="quick-assessment"
        ref={quickFormSectionRef}
        className="scroll-mt-24 bg-[var(--color-deep-forest)] pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-36"
      >
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <EditorialReveal className="lg:col-span-5">
              <Eyebrow className="text-[var(--color-muted-gold)]">
                {t('pages.home.quickForm.eyebrow')}
              </Eyebrow>
              <Heading
                as="h2"
                size="section"
                className="mt-4 text-[var(--color-warm-ivory)]"
              >
                {t('pages.home.quickForm.title')}
              </Heading>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-warm-ivory)]/80">
                {t('pages.home.quickForm.subtitle')}
              </p>

              <ul className="mt-8 space-y-3.5">
                {quickFormHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[var(--color-warm-ivory)]/90 sm:text-base"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-muted-gold)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 border-t border-[var(--color-warm-ivory)]/15 pt-6">
                <p className="text-xs text-[var(--color-warm-ivory)]/70">
                  {t('pages.home.quickForm.fullFormPrompt')}
                </p>
                <div className="mt-2.5">
                  <EditorialLink
                    to={toRoute('contact')}
                    className="text-[var(--color-warm-ivory)] hover:text-[var(--color-muted-gold)]"
                  >
                    <span>{t('pages.home.quickForm.fullFormLink')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </EditorialLink>
                </div>
              </div>
            </EditorialReveal>

            <div className="lg:col-span-7">
              <PropertyInquiryForm
                idPrefix="home-quick"
                defaultMode="quick"
                allowModeSwitch
                initialLocation={selectedRegion}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 9. FAQ Preview */}
      <section className="relative z-10 -mt-8 rounded-t-[32px] bg-[var(--color-warm-ivory)] py-16 sm:-mt-10 sm:rounded-t-[44px] sm:py-24 lg:py-28">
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
