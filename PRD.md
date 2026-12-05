# HUURBAKEN — Product Requirements & Execution Brief

## 1. Project Overview

**Project:** Huurbaken Website  
**Business:** Direct acquisition of rented residential properties  
**Market:** Germany  
**Primary audience:** Property owners and landlords  
**Primary objective:** Generate qualified property acquisition inquiries.

Huurbaken is a fictional German property acquisition company that purchases rented homes and residential buildings directly from their owners.

The website must communicate trust, clarity, professionalism and simplicity.

This is NOT a property listing portal, real estate marketplace, property management platform or traditional estate agency website.

### Core positioning

"Sell your rented property. Directly. With clarity."

The website should explain how property owners can approach Huurbaken about selling their rented residential property.

Do not invent purchase guarantees, transaction timelines, valuation guarantees, customer testimonials, company history, awards, statistics or financial claims.

## 2. Project Goals

Primary:
- Generate property-owner inquiries.
- Explain the direct acquisition process.
- Establish a credible and professional brand presence.
- Make contacting Huurbaken straightforward.

Secondary:
- Explain how selling a rented property works.
- Address common owner concerns.
- Communicate a transparent acquisition approach.
- Establish a professional digital identity.

## 3. Target Audience

- Private landlords.
- Owners of apartment buildings.
- Owners of multi-family residential properties.
- Real estate investors.
- Owners of inherited rental properties.
- Owners of multiple rented residential units.

The audience should feel that Huurbaken understands the complexities of owning and selling rented property.

## 4. Brand & Visual Direction

**Creative direction:** Premium European Editorial.

Design characteristics:
- Sophisticated European visual language.
- Architectural editorial photography.
- Strong typographic hierarchy.
- Generous whitespace.
- Refined spacing and composition.
- Minimal but purposeful animations.
- Clear conversion-focused layouts.
- Restrained use of decorative elements.

Suggested initial color palette:

- Deep Forest: #173B32
- Warm Ivory: #F4F0E7
- Muted Gold: #C7A77A
- Pure White: #FFFFFF
- Charcoal: #252B27

Typography:
- Headings: DM Serif Display.
- Body: Inter.
- Interface: Inter.

Use accessible color contrast.

Do not create a generic real estate template.

### Logo integration

The logo will be designed separately and supplied later.

Until then:
- Use a temporary typographic HUURBAKEN wordmark.
- Keep logo dimensions and placement configurable.
- Do not create a competing AI-generated logo.
- Prepare public/logo.svg and public/favicon.svg integration points.
- Do not finalize favicon artwork until the actual logo is supplied.

## 5. Website Architecture

Required pages:

1. Home (/)
2. How It Works (/how-it-works)
3. About (/about)
4. FAQ (/faq)
5. Contact (/contact)
6. Privacy Policy (/privacy)

Consider a legal information / Impressum page for the German market. Do not invent company registration details, legal identity, address, contact details or VAT information.

### Navigation

- Logo
- How It Works
- About
- FAQ
- Contact
- Language switcher
- Primary CTA: Request a Property Assessment

Navigation must be responsive and accessible.

## 6. Homepage Content Structure

Build the homepage in this order:

### Section 1: Hero

A compelling editorial hero with architectural photography.

Suggested headline:

"Your property. Your decision. A direct way forward."

Supporting text:

"Own a rented apartment or residential building in Germany? Explore a straightforward way to discuss selling your property directly with Huurbaken."

Primary CTA:
"Request a Property Assessment"

Secondary CTA:
"How It Works"

Avoid cluttering the hero with unnecessary cards and badges.

### Section 2: Trust / Value Proposition

Explain three principles:

- Direct communication.
- Clarity throughout the process.
- Understanding of rented residential properties.

These are brand positioning statements, not fabricated customer results.

### Section 3: Who We Work With

Explain the relevant property categories:

- Rented apartments.
- Multi-family residential buildings.
- Residential property portfolios.
- Inherited rental properties.

Use high-quality, consistent photography.

### Section 4: Why Consider a Direct Sale?

Address owner concerns:

- Existing tenancy agreements.
- Coordinating with multiple prospective buyers.
- Time and effort involved in traditional selling.
- Uncertainty during negotiations.

Never suggest that existing tenants can simply be removed or that tenancy agreements disappear after a sale.

### Section 5: How It Works

Show a simple four-stage process:

1. Share your property details.
2. Huurbaken reviews your inquiry.
3. Discuss the property and possible next steps.
4. Explore a potential direct sale.

Do not invent guaranteed response times.

### Section 6: Property Owner CTA

A prominent conversion section directing visitors to the inquiry form.

### Section 7: FAQ Preview

Display relevant questions with links to the complete FAQ page.

### Section 8: Footer

Include:
- Brand identity.
- Navigation.
- Contact information only when supplied.
- Privacy Policy.
- Impressum/legal information when verified.
- Language switcher.

## 7. Internationalization

Two supported languages:

- English: default.
- Dutch: secondary.

Use react-i18next or an equivalent structured localization solution.

Requirements:
- Every page translated.
- Every navigation item translated.
- All buttons translated.
- All forms translated.
- Validation messages translated.
- Success and error messages translated.
- FAQ content translated.
- Page metadata translated.
- Footer translated.

Suggested URL architecture:

English:
- /
- /how-it-works
- /about
- /faq
- /contact
- /privacy

Dutch:
- /nl
- /nl/hoe-het-werkt
- /nl/over-ons
- /nl/veelgestelde-vragen
- /nl/contact
- /nl/privacy

The language switcher must preserve the equivalent page whenever possible.

English should load by default.

Persist the visitor's language preference appropriately, without overriding an explicitly requested URL language.

Dutch translations must sound natural to Dutch-speaking users. Do not use machine-translated placeholder text.

## 8. Lead Generation System

Use Formspree for email-based lead notifications.

No custom backend or database is required.

Create a reusable, validated property inquiry form.

Fields:

Required:
- Full name.
- Email address.
- Property type.
- Property address.
- Privacy consent.

Optional:
- Phone number.
- Number of residential units.
- Additional property information.

Property type options:
- Apartment.
- Multi-family residential building.
- Residential property portfolio.
- Other residential property.

### Functional requirements

- Use React Hook Form and Zod.
- Validate email addresses.
- Validate required fields.
- Translate validation errors.
- Show field-level feedback.
- Show a loading state.
- Prevent duplicate submissions while processing.
- Submit through Formspree.
- Show success only after successful submission.
- Show a useful error state if submission fails.
- Include a spam honeypot.
- Do not expose private credentials.
- Never log submitted personal information.

Use a Vite environment variable:

VITE_FORMSPREE_ENDPOINT

Create an .env.example file.

Do not hardcode a fabricated Formspree endpoint.

If the endpoint is missing, show a clear configuration error and document the setup requirement. Never simulate a successful submission.

Privacy consent must be explicit and unchecked by default. Do not bundle unrelated marketing consent into the inquiry submission.

## 9. Technical Stack

Required:
- React.
- Vite.
- TypeScript.
- Tailwind CSS.
- React Router.
- react-i18next.
- React Hook Form.
- Zod.
- Framer Motion or Motion.
- Lucide React.
- Formspree.

Use compatible stable package versions.

Do not introduce unnecessary backend infrastructure.

## 10. Design System & Component Architecture

Build reusable components:

- Header.
- Navigation.
- MobileNavigation.
- Footer.
- LanguageSwitcher.
- PrimaryButton.
- SecondaryButton.
- SectionHeading.
- PropertyCard.
- ProcessStep.
- FAQAccordion.
- InquiryForm.
- FormField.
- CTASection.
- PageTransition.

Use a consistent spacing, typography and color system.

Avoid:
- Excessive rounded cards.
- Excessive gradients.
- Unnecessary glassmorphism.
- Overloaded animations.
- Generic AI-generated layouts.
- Decorative elements without a purpose.

## 11. Responsive Requirements

Test at:
- Mobile: 360px, 390px, 430px.
- Tablet: 768px.
- Laptop: 1024px.
- Desktop: 1280px and 1440px.

Requirements:
- No horizontal overflow.
- Readable typography.
- Proper image cropping.
- Functional mobile navigation.
- Accessible buttons and form controls.
- Correct section spacing.
- Responsive inquiry form.
- Touch-friendly interactions.

## 12. SEO & Accessibility

SEO:
- Unique title and meta description for every page and language.
- Canonical URLs.
- Correct hreflang annotations.
- Open Graph metadata.
- XML sitemap.
- robots.txt.
- Semantic HTML.
- Descriptive image alt text.
- Relevant structured data only when factually supported.

Accessibility:
- Semantic landmarks.
- Keyboard navigation.
- Visible focus states.
- Accessible labels.
- Appropriate contrast.
- Reduced-motion support.
- Accessible FAQ interactions.
- Form errors announced appropriately.

## 13. Performance

- Optimize images.
- Use modern image formats where possible.
- Lazy-load below-the-fold images.
- Avoid unnecessarily large dependencies.
- Avoid layout shifts.
- Keep animation performance smooth.
- Verify production build.
- Monitor console errors.

## 14. Legal & Content Integrity

The website is for a fictional company in a technical challenge.

Do not fabricate:
- Company registration information.
- Business address.
- Telephone number.
- Email address.
- VAT identification.
- Customer reviews.
- Client logos.
- Awards.
- Certifications.
- Transaction statistics.

Use clear, neutral placeholder configuration for missing legal/company information.

The privacy policy must accurately disclose Formspree-based inquiry handling and must be reviewed against the actual processing configuration before representing the site as legally compliant.

## 15. Deployment

Target: Vercel.

Requirements:
- Production build must pass.
- All routes must work after direct refresh.
- HTTPS must work.
- No missing assets.
- No console errors.
- Environment variables documented.
- Git repository organized.
- README complete.

## 16. Acceptance Criteria

The project is complete only when:

1. Every required page works.
2. Both languages work across all pages.
3. Language switching preserves page context.
4. The navigation works on mobile and desktop.
5. The inquiry form validates correctly.
6. Formspree successfully receives a test submission.
7. Success and failure states work.
8. The website is responsive.
9. The logo and favicon are integrated.
10. SEO essentials are implemented.
11. The production build passes.
12. The deployed HTTPS website works.
13. GitHub repository contains the complete source.
14. README documents setup, deployment and configuration.

Quality and functionality take precedence over unnecessary feature expansion.