import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { ButtonLink } from '@/components/Button';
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

      <section className="py-24 sm:py-32">
        <Container>
          <div className="max-w-xl">
            <Eyebrow>{t('pages.notFound.eyebrow')}</Eyebrow>
            <Heading as="h1" size="page" className="mt-4">
              {t('pages.notFound.title')}
            </Heading>
            <Text variant="lead" className="mt-4">
              {t('pages.notFound.description')}
            </Text>
            <ButtonLink to={toRoute('home')} variant="primary" size="lg" className="mt-8">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t('pages.notFound.backHome')}</span>
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
export default NotFoundPage;
