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

      <section className="py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-10">
            {sections.map((section) => (
              <div
                key={section.title}
                className="border-t border-[var(--color-border-subtle)] pt-6"
              >
                <Heading as="h2" size="card">
                  {section.title}
                </Heading>
                <Text
                  variant="body"
                  className="mt-3 text-[var(--color-text-secondary)]"
                >
                  {section.body}
                </Text>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
export default PrivacyPage;
