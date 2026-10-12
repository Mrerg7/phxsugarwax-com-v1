export const SITE = {
  name: 'phxsugarwax.com',
  title: 'phxsugarwax.com | Premium Domain for Sale | Phoenix Sugar Waxing',
  description:
    'phxsugarwax.com is a premium .com domain for sale for $25,000. Own the memorable Phoenix sugar waxing domain for a salon, mobile service, or beauty brand.',
  url: 'https://phxsugarwax.com',
  email: 'sales@desertrich.com',
  locale: 'en_US',
  location: 'Phoenix, Arizona',
  googleSiteVerification: 'YTOvRPEubr_jBnw9HnZNLrHy1Wkg7TuiJGKpoP1fs60',
} as const;

export const DOMAIN_PRICE = 25000;

export const CF_IMAGES = {
  accountHash: '-sPAUAWeA405NiWJ0SNIQA',
  heroImageId: '483dfc61-9deb-4dd2-7d24-c0ad12633000',
} as const;

export function cfImageUrl(imageId: string, variant = 'public'): string {
  return `https://imagedelivery.net/${CF_IMAGES.accountHash}/${imageId}/${variant}`;
}

export const OG_IMAGE = cfImageUrl(CF_IMAGES.heroImageId);

export const ACQUISITION_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent('phxsugarwax.com Domain Acquisition Inquiry')}&body=${encodeURIComponent('Hello,\n\nI am interested in acquiring phxsugarwax.com.\n\nIntended use:\nBudget range:\n\nThank you.')}`;

export const DISCLAIMER_DATE = 'July 2, 2026';
