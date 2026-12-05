import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Search, X } from 'lucide-react';
import { Container } from '@/components/Container';
import { FAQAccordion, type FAQItem } from '@/components/FAQAccordion';
import { PageMeta } from '@/components/PageMeta';
import { Heading, Text } from '@/components/Typography';
import { EditorialLink } from '@/components/motion/EditorialLink';
import { useLocalizedNavigation } from '@/hooks/useLocalizedNavigation';
import { CTASection } from '@/sections/CTASection';
import { PageHeaderSection } from '@/sections/PageHeaderSection';

type FAQCategoryKey = 'all' | 'process' | 'tenancies' | 'discretion';

interface CategorizedFAQItem extends FAQItem {
  category: Exclude<FAQCategoryKey, 'all'>;
}

const CATEGORY_KEYS: readonly FAQCategoryKey[] = [
  'all',
  'process',
  'tenancies',
  'discretion',
] as const;

export function FaqPage() {
  const { t } = useTranslation();
  const { toRoute } = useLocalizedNavigation();
  const [activeCategory, setActiveCategory] = useState<FAQCategoryKey>('all');
  const [query, setQuery] = useState('');

  const items = t('pages.faq.items', {
    returnObjects: true,
  }) as CategorizedFAQItem[];

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
      );
    });
  }, [items, activeCategory, query]);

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
                <div className="mt-5">
                  <EditorialLink to={toRoute('contact')}>
                    <span>{t('pages.faq.ctaButton')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </EditorialLink>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8">
              {/* Interactive Search & Category Filters */}
              <div className="mb-8 space-y-4">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--color-charcoal-muted)]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={t('pages.faq.searchPlaceholder')}
                    aria-label={t('pages.faq.searchPlaceholder')}
                    className="w-full appearance-none rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] py-3 pr-10 pl-11 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-charcoal-muted)]/60 transition-all duration-200 hover:border-[var(--color-border-strong)] focus:border-[var(--color-deep-forest)] focus:outline-none focus:ring-2 focus:ring-[var(--color-muted-gold)]/35"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-3 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[var(--color-charcoal-muted)] transition-colors hover:bg-[var(--color-warm-ivory)] hover:text-[var(--color-deep-forest)] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div
                  role="tablist"
                  aria-label={t('pages.faq.eyebrow')}
                  className="flex flex-wrap gap-2"
                >
                  {CATEGORY_KEYS.map((cat) => {
                    const active = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(cat)}
                        className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200 sm:text-sm cursor-pointer ${
                          active
                            ? 'border-[var(--color-deep-forest)] bg-[var(--color-deep-forest)] text-[var(--color-warm-ivory)] shadow-xs'
                            : 'border-[var(--color-border-subtle)] bg-[var(--color-white)] text-[var(--color-charcoal-muted)] hover:border-[var(--color-deep-forest)] hover:text-[var(--color-deep-forest)]'
                        }`}
                      >
                        {t(`pages.faq.categories.${cat}`)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {filteredItems.length > 0 ? (
                <FAQAccordion items={filteredItems} />
              ) : (
                <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-8 text-center">
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {t('pages.faq.emptyState')}
                  </p>
                  <div className="mt-4">
                    <EditorialLink to={toRoute('contact')}>
                      <span>{t('pages.faq.ctaButton')}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </EditorialLink>
                  </div>
                </div>
              )}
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
