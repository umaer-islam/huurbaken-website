import { useTranslation } from 'react-i18next';
import { Container } from '@/components/Container';
import { FAQAccordion, type FAQItem } from '@/components/FAQAccordion';
import { PageMeta } from '@/components/PageMeta';
import { Heading, Text } from '@/components/Typography';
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

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Heading as="h2" size="card">
                  {t('pages.faq.ctaTitle')}
                </Heading>
                <Text variant="small" className="mt-3 max-w-xs">
                  {t('pages.faq.ctaDescription')}
                </Text>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <FAQAccordion items={items} />
            </div>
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
