import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import { Container } from '@/components/Container';
import { PageMeta } from '@/components/PageMeta';
import { PropertyInquiryForm } from '@/components/PropertyInquiryForm';
import { Heading, Text } from '@/components/Typography';
import { PageHeaderSection } from '@/sections/PageHeaderSection';

export function ContactPage() {
  const { t } = useTranslation();

  const sideItems = t('pages.contact.sideItems', {
    returnObjects: true,
  }) as string[];

  return (
    <>
      <PageMeta
        title={t('meta.contact.title')}
        description={t('meta.contact.description')}
      />

      <PageHeaderSection
        eyebrow={t('pages.contact.eyebrow')}
        title={t('pages.contact.title')}
        description={t('pages.contact.description')}
      />

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Heading as="h2" size="card">
                {t('pages.contact.sideTitle')}
              </Heading>
              <ul className="mt-6 space-y-3.5">
                {sideItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-deep-forest)]"
                      aria-hidden="true"
                    />
                    <span className="text-[var(--color-text-primary)]">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-[var(--color-border-subtle)] pt-6">
                <Text variant="caption" className="leading-relaxed">
                  {t('pages.contact.privacyNote')}
                </Text>
              </div>
            </div>

            <div className="lg:col-span-8">
              <PropertyInquiryForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
export default ContactPage;
