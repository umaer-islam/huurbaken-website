import { useTranslation } from 'react-i18next';
import { Container } from '@/components/Container';
import { FAQAccordion, type FAQItem } from '@/components/FAQAccordion';
import { PageMeta } from '@/components/PageMeta';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { CTASection } from '@/sections/CTASection';
import { PageHeaderSection } from '@/sections/PageHeaderSection';

export function FaqPage() {
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();

  const items = t('pages.faq.items', { returnObjects: true }) as FAQItem[];

  return (
    <>
      <PageMeta title={t('meta.faq.title')} description={t('meta.faq.description')} />

      <PageHeaderSection
        eyebrow={t('pages.faq.eyebrow')}
        title={t('pages.faq.title')}
        description={t('pages.faq.description')}
      />

      <section className="py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <FAQAccordion items={items} />
          </div>
        </Container>
      </section>

      <CTASection
        title={t('pages.faq.ctaTitle')}
        description={t('pages.faq.ctaDescription')}
        buttonLabel={t('pages.faq.ctaButton')}
        buttonTo={toRoute('contact')}
        tone="ivory"
      />
    </>
  );
}
export default FaqPage;
