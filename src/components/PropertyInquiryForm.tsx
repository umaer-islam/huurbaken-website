import { useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/Button';
import {
  CustomCheckbox,
  CustomSelect,
  type SelectOption,
} from '@/components/FormControls';
import type {
  FormSubmissionStatus,
  PropertyCategory,
  PropertyInquiryValues,
} from '@/types/form';

interface PropertyInquiryFormProps {
  className?: string;
}

function getInputClass(hasError?: boolean) {
  return `mt-2 w-full appearance-none rounded-[var(--radius-sm)] border px-4 py-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-charcoal-muted)]/55 transition-all duration-200 focus:outline-none ${
    hasError
      ? 'border-[var(--color-error)] bg-[var(--color-error)]/[0.03] focus:ring-2 focus:ring-[var(--color-error)]/25'
      : 'border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)]/45 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-white)] focus:border-[var(--color-deep-forest)] focus:bg-[var(--color-white)] focus:ring-2 focus:ring-[var(--color-muted-gold)]/35'
  }`;
}

export function PropertyInquiryForm({ className = '' }: PropertyInquiryFormProps) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<FormSubmissionStatus>('idle');
  const [serverError, setServerError] = useState<string | null>(null);

  const propertyTypeOptions: readonly SelectOption<PropertyCategory>[] = useMemo(
    () => [
      { value: 'apartment', label: t('form.propertyTypes.apartment') },
      { value: 'multi-family', label: t('form.propertyTypes.multi-family') },
      { value: 'portfolio', label: t('form.propertyTypes.portfolio') },
      { value: 'other', label: t('form.propertyTypes.other') },
    ],
    [t],
  );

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
    control,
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
        className={`rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-white)] p-8 shadow-[0_8px_28px_rgba(23,59,50,0.05)] sm:p-10 ${className}`.trim()}
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-success)]"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-[family-name:var(--font-serif)] text-2xl text-[var(--color-deep-forest)]">
              {t('form.successTitle')}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--color-text-secondary)]">
              {t('form.successMessage')}
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-deep-forest)] underline decoration-[var(--color-muted-gold)] underline-offset-8 hover:opacity-80 cursor-pointer"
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
      className={`rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-6 shadow-[0_8px_28px_rgba(23,59,50,0.04)] sm:p-10 ${className}`.trim()}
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
          className="mb-8 flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--color-error)]/30 bg-[var(--color-error)]/5 p-4 text-sm text-[var(--color-error)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-medium">{t('form.errorTitle')}</p>
            <p className="mt-0.5">{serverError}</p>
          </div>
        </motion.div>
      )}

      {/* Group 1: Contact Details */}
      <div>
        <h3 className="border-b border-[var(--color-border-subtle)] pb-3 font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted-gold-dark)]">
          {t('form.sectionContact')}
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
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
              className={getInputClass(Boolean(errors.fullName))}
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
              className={getInputClass(Boolean(errors.email))}
              {...register('email')}
            />
            {errors.email && (
              <p id="email-error" role="alert" className="mt-1.5 text-xs text-[var(--color-error)]">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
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
              className={`${getInputClass(false)} sm:max-w-xs`}
              {...register('phone')}
            />
          </div>
        </div>
      </div>

      {/* Group 2: Property Details */}
      <div className="mt-10">
        <h3 className="border-b border-[var(--color-border-subtle)] pb-3 font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted-gold-dark)]">
          {t('form.sectionProperty')}
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label
              id="propertyType-label"
              htmlFor="propertyType"
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              {t('form.propertyTypeLabel')} <span aria-hidden="true">*</span>
            </label>
            <Controller
              control={control}
              name="propertyType"
              render={({ field }) => (
                <CustomSelect
                  id="propertyType"
                  ariaLabelledBy="propertyType-label"
                  value={field.value}
                  options={propertyTypeOptions}
                  onChange={field.onChange}
                  hasError={Boolean(errors.propertyType)}
                />
              )}
            />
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
              className={getInputClass(false)}
              {...register('unitCount')}
            />
          </div>

          <div className="sm:col-span-3">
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
              className={getInputClass(Boolean(errors.propertyAddress))}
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

          <div className="sm:col-span-3">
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
              className={`${getInputClass(false)} resize-y`}
              {...register('additionalInfo')}
            />
          </div>
        </div>
      </div>

      {/* Consent & Submit */}
      <div className="mt-8 border-t border-[var(--color-border-subtle)] pt-6">
        <Controller
          control={control}
          name="consent"
          render={({ field }) => (
            <CustomCheckbox
              id="consent"
              checked={field.value}
              onChange={field.onChange}
              hasError={Boolean(errors.consent)}
              describedBy={errors.consent ? 'consent-error' : undefined}
            >
              {t('form.consentLabel')} <span aria-hidden="true">*</span>
            </CustomCheckbox>
          )}
        />
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-2 text-xs text-[var(--color-error)]">
            {errors.consent.message}
          </p>
        )}

        <div className="mt-7">
          <Button type="submit" variant="primary" size="lg" disabled={busy}>
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>{busy ? t('form.submitting') : t('form.submit')}</span>
          </Button>
        </div>
      </div>
    </form>
  );
}
