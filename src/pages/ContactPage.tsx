import { useTranslation } from 'react-i18next';
import { Check, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/Container';
import { PageMeta } from '@/components/PageMeta';
import { PropertyInquiryForm } from '@/components/PropertyInquiryForm';
import { Heading, Text } from '@/components/Typography';
import { EditorialReveal } from '@/components/motion/EditorialReveal';
import { PageHeaderSection } from '@/sections/PageHeaderSection';

interface TimelineStep {
  step: string;
  title: string;
  description: string;
}

export function ContactPage() {
  const { t } = useTranslation();

  const sideItems = t('pages.contact.sideItems', {
    returnObjects: true,
  }) as string[];
  const timeline = t('pages.contact.timeline', {
    returnObjects: true,
  }) as TimelineStep[];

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

      <section className="py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <aside className="space-y-8 lg:col-span-4 lg:sticky lg:top-28">
              <EditorialReveal className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-6 shadow-[0_6px_22px_rgba(23,59,50,0.04)] sm:p-7">
                <Heading as="h2" size="card">
                  {t('pages.contact.sideTitle')}
                </Heading>
                <ul className="mt-5 space-y-3">
                  {sideItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-deep-forest)]"
                        aria-hidden="true"
                      />
                      <span className="text-[var(--color-text-primary)]">{item}</span>
                    </li>
                  ))}
                </ul>
              </EditorialReveal>

              <EditorialReveal
                delay={0.08}
                className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory-muted)]/60 p-6 sm:p-7"
              >
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted-gold-dark)]">
                  {t('pages.contact.timelineTitle')}
                </h2>
                <ol className="mt-5 space-y-5">
                  {timeline.map((item) => (
                    <li key={item.step} className="flex items-start gap-3.5">
                      <span className="font-[family-name:var(--font-serif)] text-xl leading-none text-[var(--color-muted-gold-dark)]">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-deep-forest)]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </EditorialReveal>

              <div className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)]/70 p-4">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-deep-forest)]"
                  aria-hidden="true"
                />
                <Text variant="caption" className="leading-relaxed">
                  {t('pages.contact.privacyNote')}
                </Text>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <PropertyInquiryForm
                idPrefix="contact-form"
                defaultMode="full"
                allowModeSwitch
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
export default ContactPage;
