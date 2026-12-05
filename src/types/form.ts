export type FormSubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

export type PropertyCategory =
  | 'apartment'
  | 'multi-family'
  | 'portfolio'
  | 'other';

export interface PropertyInquiryValues {
  fullName: string;
  email: string;
  phone?: string;
  propertyType: PropertyCategory;
  propertyAddress: string;
  unitCount?: string;
  additionalInfo?: string;
  consent: boolean;
  _gotcha?: string;
}
