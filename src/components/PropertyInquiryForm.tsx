import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import type { FormSubmissionStatus, PropertyInquiryValues } from '@/types/form';

interface PropertyInquiryFormProps {
  className?: string;
}

export function PropertyInquiryForm({ className = '' }: PropertyInquiryFormProps) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<FormSubmissionStatus>('idle');
  const [serverError, setServerError] = useState<string | null>(null);

  const schema = useMemo(
    () =>
      z.object({
        fullName: z.string().trim().min(1, t('form.validation.fullNameRequired')),
        email: z.string().trim().email(t('form.validation.emailInvalid')),
        phone: z.string().trim().optional(),
        propertyType: z.enum(['apartment', 'multi-family', 'portfolio', 'other']),
        propertyAddress: z
          .string()
          .trim()
          .min(4, t('form.validation.propertyAddressRequired')),
        unitCount: z.string().trim().optional(),
        additionalInfo: z.string().trim().optional(),
        consent: z.boolean().refine((val) => val === true, {
          message: t('form.validation.consentRequired'),
        }),
        _gotcha: z.string().optional(),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PropertyInquiryValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      propertyType: 'apartment',
      propertyAddress: '',
      unitCount: '',
      additionalInfo: '',
      consent: false,
      _gotcha: '',
    },
  });

  const onSubmit = async (values: PropertyInquiryValues) => {
    if (isSubmitting || status === 'submitting') return;

    // Honeypot check: silently ignore automated bot submissions
    if (values._gotcha && values._gotcha.trim().length > 0) {
      setStatus('success');
      reset();
      return;
    }

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
    if (!endpoint) {
      setStatus('error');
      setServerError(t('form.errorNotConfigured'));
      return;
    }

    setStatus('submitting');
    setServerError(null);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName,
          email: values.email,
          phone: values.phone || undefined,
          propertyType: values.propertyType,
          propertyAddress: values.propertyAddress,
          unitCount: values.unitCount || undefined,
          additionalInfo: values.additionalInfo || undefined,
          consent: values.consent ? 'confirmed' : 'declined',
          _gotcha: values._gotcha || '',
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          errors?: Array<{ message?: string }>;
        } | null;
        throw new Error(data?.errors?.[0]?.message || t('form.errorGeneric'));
      }

      setStatus('success');
      reset();
    } catch (error) {
      setStatus('error');
      setServerError(
        error instanceof Error && error.message
          ? error.message
          : t('form.errorGeneric'),
      );
    }
  };

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        role="status"
        className={`rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-white)] p-6 sm:p-8 ${className}`.trim()}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-[family-name:var(--font-serif)] text-xl text-[var(--color-deep-forest)]">
              {t('form.successTitle')}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {t('form.successMessage')}
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-4 text-xs font-medium uppercase tracking-wider text-[var(--color-deep-forest)] underline underline-offset-4 hover:opacity-80 cursor-pointer"
            >
              {t('form.sendAnother')}
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  const busy = isSubmitting || status === 'submitting';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={`rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-6 sm:p-8 ${className}`.trim()}
    >
      {/* Honeypot spam protection */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="_gotcha">Leave this field empty</label>
        <input
          id="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('_gotcha')}
        />
      </div>

      {status === 'error' && serverError && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--color-error)]/30 bg-[var(--color-error)]/5 p-4 text-sm text-[var(--color-error)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-medium">{t('form.errorTitle')}</p>
            <p className="mt-0.5">{serverError}</p>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-[var(--color-text-primary)]"
          >
            {t('form.fullNameLabel')} <span aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder={t('form.fullNamePlaceholder')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-charcoal-muted)]/60"
            {...register('fullName')}
          />
          {errors.fullName && (
            <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-[var(--color-error)]">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[var(--color-text-primary)]"
          >
            {t('form.emailLabel')} <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={t('form.emailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-charcoal-muted)]/60"
            {...register('email')}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1.5 text-xs text-[var(--color-error)]">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-[var(--color-text-primary)]"
          >
            {t('form.phoneLabel')}
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder={t('form.phonePlaceholder')}
            className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-charcoal-muted)]/60"
            {...register('phone')}
          />
        </div>

        <div>
          <label
            htmlFor="propertyType"
            className="block text-sm font-medium text-[var(--color-text-primary)]"
          >
            {t('form.propertyTypeLabel')} <span aria-hidden="true">*</span>
          </label>
          <select
            id="propertyType"
            className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)]"
            {...register('propertyType')}
          >
            <option value="apartment">{t('form.propertyTypes.apartment')}</option>
            <option value="multi-family">{t('form.propertyTypes.multi-family')}</option>
            <option value="portfolio">{t('form.propertyTypes.portfolio')}</option>
            <option value="other">{t('form.propertyTypes.other')}</option>
          </select>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label
            htmlFor="propertyAddress"
            className="block text-sm font-medium text-[var(--color-text-primary)]"
          >
            {t('form.propertyAddressLabel')} <span aria-hidden="true">*</span>
          </label>
          <input
            id="propertyAddress"
            type="text"
            placeholder={t('form.propertyAddressPlaceholder')}
            aria-invalid={Boolean(errors.propertyAddress)}
            aria-describedby={errors.propertyAddress ? 'propertyAddress-error' : undefined}
            className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-charcoal-muted)]/60"
            {...register('propertyAddress')}
          />
          {errors.propertyAddress && (
            <p
              id="propertyAddress-error"
              role="alert"
              className="mt-1.5 text-xs text-[var(--color-error)]"
            >
              {errors.propertyAddress.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="unitCount"
            className="block text-sm font-medium text-[var(--color-text-primary)]"
          >
            {t('form.unitCountLabel')}
          </label>
          <input
            id="unitCount"
            type="text"
            inputMode="numeric"
            placeholder={t('form.unitCountPlaceholder')}
            className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-charcoal-muted)]/60"
            {...register('unitCount')}
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="additionalInfo"
          className="block text-sm font-medium text-[var(--color-text-primary)]"
        >
          {t('form.additionalInfoLabel')}
        </label>
        <textarea
          id="additionalInfo"
          rows={4}
          placeholder={t('form.additionalInfoPlaceholder')}
          className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-charcoal-muted)]/60"
          {...register('additionalInfo')}
        />
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)] cursor-pointer">
          <input
            type="checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-1 h-4 w-4 shrink-0 rounded border-[var(--color-border-strong)] accent-[var(--color-deep-forest)]"
            {...register('consent')}
          />
          <span>
            {t('form.consentLabel')} <span aria-hidden="true">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-1.5 text-xs text-[var(--color-error)]">
            {errors.consent.message}
          </p>
        )}
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-deep-forest)] px-6 py-3.5 text-sm font-medium text-[var(--color-warm-ivory)] transition-colors hover:bg-[var(--color-deep-forest-hover)] disabled:cursor-not-allowed disabled:opacity-65 cursor-pointer"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{busy ? t('form.submitting') : t('form.submit')}</span>
        </button>
      </div>
    </form>
  );
}
