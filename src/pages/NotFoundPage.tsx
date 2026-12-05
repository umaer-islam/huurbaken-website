import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/Container';
import { PageMeta } from '@/components/PageMeta';
import { Eyebrow, Heading, Text } from '@/components/Typography';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';

export function NotFoundPage() {
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();

  return (
    <>
      <PageMeta
        title={t('meta.notFound.title')}
        description={t('meta.notFound.description')}
        noIndex
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-xl">
            <Eyebrow>{t('pages.notFound.eyebrow')}</Eyebrow>
            <Heading as="h1" size="display" className="mt-3">
              {t('pages.notFound.title')}
            </Heading>
            <Text variant="lead" className="mt-4">
              {t('pages.notFound.description')}
            </Text>
            <Link
              to={toRoute('home')}
              className="mt-8 inline-flex items-center rounded-[var(--radius-sm)] bg-[var(--color-deep-forest)] px-5 py-3 text-sm font-medium text-[var(--color-warm-ivory)] transition-colors hover:bg-[var(--color-deep-forest-hover)]"
            >
              {t('pages.notFound.backHome')}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
export default NotFoundPage;
