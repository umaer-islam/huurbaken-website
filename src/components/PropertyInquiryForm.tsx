import { useEffect, useMemo, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  CustomCheckbox,
  CustomSelect,
  type SelectOption,
} from '@/components/FormControls';
import RubberSegment from '@/components/ui/RubberSegment';
import SlideCommit from '@/components/ui/SlideCommit';
import type {
  FormSubmissionStatus,
  PropertyCategory,
  PropertyInquiryValues,
} from '@/types/form';

export type InquiryFormMode = 'quick' | 'full';

interface PropertyInquiryFormProps {
  className?: string;
  defaultMode?: InquiryFormMode;
  allowModeSwitch?: boolean;
  initialLocation?: string;
  idPrefix?: string;
}

interface SubmittedSummary {
  fullName: string;
  propertyTypeLabel: string;
  propertyAddress: string;
  mode: InquiryFormMode;
}

function getInputClass(hasError?: boolean) {
  return `mt-2 w-full appearance-none rounded-[var(--radius-sm)] border px-4 py-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-charcoal-muted)]/55 transition-all duration-200 focus:outline-none ${
    hasError
      ? 'border-[var(--color-error)] bg-[var(--color-error)]/[0.03] focus:ring-2 focus:ring-[var(--color-error)]/25'
      : 'border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)]/45 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-white)] focus:border-[var(--color-deep-forest)] focus:bg-[var(--color-white)] focus:ring-2 focus:ring-[var(--color-muted-gold)]/35'
  }`;
}

export function PropertyInquiryForm({
  className = '',
  defaultMode = 'full',
  allowModeSwitch = true,
  initialLocation,
  idPrefix = 'inquiry',
}: PropertyInquiryFormProps) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<InquiryFormMode>(defaultMode);
  const [status, setStatus] = useState<FormSubmissionStatus>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<SubmittedSummary | null>(null);
  const doneTimerRef = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(doneTimerRef.current);
    },
    [],
  );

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
          .min(2, t('form.validation.propertyAddressRequired')),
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
    setValue,
    trigger,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<PropertyInquiryValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      propertyType: 'apartment',
      propertyAddress: initialLocation ?? '',
      unitCount: '',
      additionalInfo: '',
      consent: false,
      _gotcha: '',
    },
  });

  useEffect(() => {
    if (initialLocation && initialLocation.trim().length > 0) {
      setValue('propertyAddress', initialLocation, { shouldValidate: false, shouldDirty: true });
    }
  }, [initialLocation, setValue]);

  const submitPayload = async (
    values: PropertyInquiryValues,
    immediateSuccessScreen: boolean,
  ) => {
    if (isSubmitting || status === 'submitting') return;

    const matchedType =
      propertyTypeOptions.find((opt) => opt.value === values.propertyType)?.label ??
      values.propertyType;

    if (values._gotcha && values._gotcha.trim().length > 0) {
      setSubmittedSummary({
        fullName: values.fullName,
        propertyTypeLabel: matchedType,
        propertyAddress: values.propertyAddress,
        mode,
      });
      if (immediateSuccessScreen) {
        setStatus('success');
        reset();
      }
      return;
    }

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
    if (!endpoint) {
      setStatus('error');
      setServerError(t('form.errorNotConfigured'));
      throw new Error(t('form.errorNotConfigured'));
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
          inquiryMode: mode,
          fullName: values.fullName,
          email: values.email,
          phone: values.phone || undefined,
          propertyType: values.propertyType,
          propertyAddress: values.propertyAddress,
          unitCount: mode === 'full' ? values.unitCount || undefined : undefined,
          additionalInfo: mode === 'full' ? values.additionalInfo || undefined : undefined,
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

      setSubmittedSummary({
        fullName: values.fullName,
        propertyTypeLabel: matchedType,
        propertyAddress: values.propertyAddress,
        mode,
      });

      if (immediateSuccessScreen) {
        setStatus('success');
        reset();
      }
    } catch (error) {
      const msg =
        error instanceof Error && error.message
          ? error.message
          : t('form.errorGeneric');
      setStatus('error');
      setServerError(msg);
      throw new Error(msg);
    }
  };

  const onSubmit = async (values: PropertyInquiryValues) => {
    try {
      await submitPayload(values, true);
    } catch {
      // Error state is already handled in submitPayload
    }
  };

  const handleSlideConfirm = async () => {
    const valid = await trigger();
    if (!valid) {
      throw new Error('validation');
    }
    await submitPayload(getValues(), false);
  };

  const handleSlideDone = () => {
    window.clearTimeout(doneTimerRef.current);
    doneTimerRef.current = window.setTimeout(() => {
      setStatus('success');
      reset();
    }, 950);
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
          <div className="min-w-0 flex-1">
            <h3 className="font-[family-name:var(--font-serif)] text-2xl text-[var(--color-deep-forest)]">
              {t('form.successTitle')}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
              {t('form.successMessage')}
            </p>

            {submittedSummary && (
              <div className="mt-5 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-warm-ivory)]/60 p-4 text-xs sm:text-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted-gold-dark)]">
                  {t('form.summaryLabel')}
                </p>
                <dl className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <div>
                    <dt className="text-[var(--color-charcoal-muted)]">{t('form.fullNameLabel')}</dt>
                    <dd className="font-medium text-[var(--color-deep-forest)]">
                      {submittedSummary.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-charcoal-muted)]">{t('form.propertyTypeLabel')}</dt>
                    <dd className="font-medium text-[var(--color-deep-forest)]">
                      {submittedSummary.propertyTypeLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-charcoal-muted)]">
                      {submittedSummary.mode === 'quick'
                        ? t('form.locationQuickLabel')
                        : t('form.propertyAddressLabel')}
                    </dt>
                    <dd className="font-medium text-[var(--color-deep-forest)]">
                      {submittedSummary.propertyAddress}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setSubmittedSummary(null);
                setStatus('idle');
              }}
              className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-deep-forest)] underline decoration-[var(--color-muted-gold)] underline-offset-8 hover:opacity-80 cursor-pointer"
            >
              {t('form.sendAnother')}
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  const busy = isSubmitting || status === 'submitting';
  const isQuick = mode === 'quick';
  const fid = (name: string) => `${idPrefix}-${name}`;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={`rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-6 shadow-[0_12px_36px_rgba(23,59,50,0.05)] sm:p-10 ${className}`.trim()}
    >
      {/* Honeypot spam protection */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={fid('_gotcha')}>Leave this field empty</label>
        <input
          id={fid('_gotcha')}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('_gotcha')}
        />
      </div>

      {/* Mode Switcher */}
      {allowModeSwitch && (
        <div className="mb-8">
          <div className="max-w-full overflow-x-auto pb-0.5">
            <RubberSegment
              items={[
                { value: 'quick', label: t('form.modeQuick') },
                { value: 'full', label: t('form.modeFull') },
              ]}
              value={mode}
              onChange={(nextValue) => setMode(nextValue as InquiryFormMode)}
              trackColor="#EFECE3"
              thumbColor="#173B32"
              textColor="#252B27"
              activeTextColor="#F4F0E7"
              size="md"
              radius={999}
              inset={4}
              equalSlots={false}
              stretch={100}
              squash={3}
              speed={1}
              glide={75}
              draggable
              aria-label={t('form.sectionContact')}
              className="border border-[var(--color-border-subtle)]"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--color-charcoal-muted)] sm:text-sm">
            {isQuick ? t('form.modeHintQuick') : t('form.modeHintFull')}
          </p>
        </div>
      )}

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
              htmlFor={fid('fullName')}
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              {t('form.fullNameLabel')} <span aria-hidden="true">*</span>
            </label>
            <input
              id={fid('fullName')}
              type="text"
              autoComplete="name"
              placeholder={t('form.fullNamePlaceholder')}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? fid('fullName-error') : undefined}
              className={getInputClass(Boolean(errors.fullName))}
              {...register('fullName')}
            />
            {errors.fullName && (
              <p
                id={fid('fullName-error')}
                role="alert"
                className="mt-1.5 text-xs text-[var(--color-error)]"
              >
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={fid('email')}
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              {t('form.emailLabel')} <span aria-hidden="true">*</span>
            </label>
            <input
              id={fid('email')}
              type="email"
              autoComplete="email"
              placeholder={t('form.emailPlaceholder')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? fid('email-error') : undefined}
              className={getInputClass(Boolean(errors.email))}
              {...register('email')}
            />
            {errors.email && (
              <p
                id={fid('email-error')}
                role="alert"
                className="mt-1.5 text-xs text-[var(--color-error)]"
              >
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={fid('phone')}
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              {t('form.phoneLabel')}
            </label>
            <input
              id={fid('phone')}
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
      <div className="mt-9">
        <h3 className="border-b border-[var(--color-border-subtle)] pb-3 font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted-gold-dark)]">
          {t('form.sectionProperty')}
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className={isQuick ? 'sm:col-span-3' : 'sm:col-span-2'}>
            <label
              id={fid('propertyType-label')}
              htmlFor={fid('propertyType')}
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              {t('form.propertyTypeLabel')} <span aria-hidden="true">*</span>
            </label>
            <Controller
              control={control}
              name="propertyType"
              render={({ field }) => (
                <CustomSelect
                  id={fid('propertyType')}
                  ariaLabelledBy={fid('propertyType-label')}
                  value={field.value}
                  options={propertyTypeOptions}
                  onChange={field.onChange}
                  hasError={Boolean(errors.propertyType)}
                />
              )}
            />
          </div>

          {!isQuick && (
            <div>
              <label
                htmlFor={fid('unitCount')}
                className="block text-sm font-medium text-[var(--color-text-primary)]"
              >
                {t('form.unitCountLabel')}
              </label>
              <input
                id={fid('unitCount')}
                type="text"
                inputMode="numeric"
                placeholder={t('form.unitCountPlaceholder')}
                className={getInputClass(false)}
                {...register('unitCount')}
              />
            </div>
          )}

          <div className="sm:col-span-3">
            <label
              htmlFor={fid('propertyAddress')}
              className="block text-sm font-medium text-[var(--color-text-primary)]"
            >
              {isQuick ? t('form.locationQuickLabel') : t('form.propertyAddressLabel')}{' '}
              <span aria-hidden="true">*</span>
            </label>
            <input
              id={fid('propertyAddress')}
              type="text"
              placeholder={
                isQuick
                  ? t('form.locationQuickPlaceholder')
                  : t('form.propertyAddressPlaceholder')
              }
              aria-invalid={Boolean(errors.propertyAddress)}
              aria-describedby={errors.propertyAddress ? fid('propertyAddress-error') : undefined}
              className={getInputClass(Boolean(errors.propertyAddress))}
              {...register('propertyAddress')}
            />
            {errors.propertyAddress && (
              <p
                id={fid('propertyAddress-error')}
                role="alert"
                className="mt-1.5 text-xs text-[var(--color-error)]"
              >
                {errors.propertyAddress.message}
              </p>
            )}
          </div>

          {!isQuick && (
            <div className="sm:col-span-3">
              <label
                htmlFor={fid('additionalInfo')}
                className="block text-sm font-medium text-[var(--color-text-primary)]"
              >
                {t('form.additionalInfoLabel')}
              </label>
              <textarea
                id={fid('additionalInfo')}
                rows={4}
                placeholder={t('form.additionalInfoPlaceholder')}
                className={`${getInputClass(false)} resize-y`}
                {...register('additionalInfo')}
              />
            </div>
          )}
        </div>
      </div>

      {/* Consent & Submit */}
      <div className="mt-8 border-t border-[var(--color-border-subtle)] pt-6">
        <Controller
          control={control}
          name="consent"
          render={({ field }) => (
            <CustomCheckbox
              id={fid('consent')}
              checked={field.value}
              onChange={field.onChange}
              hasError={Boolean(errors.consent)}
              describedBy={errors.consent ? fid('consent-error') : undefined}
            >
              {t('form.consentLabel')} <span aria-hidden="true">*</span>
            </CustomCheckbox>
          )}
        />
        {errors.consent && (
          <p
            id={fid('consent-error')}
            role="alert"
            className="mt-2 text-xs text-[var(--color-error)]"
          >
            {errors.consent.message}
          </p>
        )}

        <div className="mt-7 flex flex-col items-start gap-2.5">
          <SlideCommit
            label={isQuick ? t('form.slideSubmitQuick') : t('form.slideSubmit')}
            doneLabel={t('form.slideDone')}
            errorLabel={t('form.slideError')}
            onConfirm={handleSlideConfirm}
            onDone={handleSlideDone}
            trackColor="#173B32"
            handleColor="#F4F0E7"
            successColor="#2D6A4F"
            dangerColor="#B83B3B"
            width={296}
            height={54}
            radius={27}
            speed={50}
            returnBounce={0.38}
            landingDip={0.026}
            holdMs={1500}
            disabled={busy}
          />
          <p className="text-xs text-[var(--color-charcoal-muted)]">
            {t('form.slideHint')}
          </p>
        </div>
      </div>
    </form>
  );
}
