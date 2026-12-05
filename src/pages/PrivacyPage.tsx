import { useTranslation } from 'react-i18next';
import { Container } from '@/components/Container';
import { PageMeta } from '@/components/PageMeta';
import { Heading, Text } from '@/components/Typography';
import { PageHeaderSection } from '@/sections/PageHeaderSection';

interface PrivacySection {
  title: string;
  body: string;
}

export function PrivacyPage() {
  const { t } = useTranslation();

  const sections = t('pages.privacy.sections', {
    returnObjects: true,
  }) as PrivacySection[];

  return (
    <>
      <PageMeta
        title={t('meta.privacy.title')}
        description={t('meta.privacy.description')}
      />

      <PageHeaderSection
        eyebrow={t('pages.privacy.eyebrow')}
        title={t('pages.privacy.title')}
        description={t('pages.privacy.description')}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 className="font-[family-name:var(--font-sans)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted-gold-dark)]">
                  {t('pages.privacy.indexHeading')}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-text-secondary)]">
                  {sections.map((section) => (
                    <li key={section.title}>{section.title}</li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="max-w-[65ch] space-y-12 lg:col-span-8">
              {sections.map((section) => (
                <div
                  key={section.title}
                  className="border-t border-[var(--color-border-subtle)] pt-7"
                >
                  <Heading as="h2" size="card">
                    {section.title}
                  </Heading>
                  <Text
                    variant="body"
                    className="mt-3.5 text-[var(--color-text-secondary)]"
                  >
                    {section.body}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
export default PrivacyPage;
