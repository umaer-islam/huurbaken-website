export type SupportedLanguage = 'en' | 'nl';

export type RouteKey =
  | 'home'
  | 'howItWorks'
  | 'about'
  | 'faq'
  | 'contact'
  | 'privacy';

export interface RouteDefinition {
  key: RouteKey;
  paths: Record<SupportedLanguage, string>;
}

export interface NavItem {
  key: RouteKey;
  labelKey: string;
}
