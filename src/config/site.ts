export const SITE = {
  name: 'phxsugarwax.com',
  title: 'phxsugarwax.com — Phoenix Sugar Waxing Domain For Sale',
  description:
    'Own phxsugarwax.com — the clean, memorable .com domain for professional sugar waxing and natural hair removal in Phoenix, Arizona. Domain for sale — serious offers considered.',
  url: 'https://phxsugarwax.com',
  email: 'sales@desertrich.com',
  locale: 'en_US',
  location: 'Phoenix, Arizona',
  googleSiteVerification: 'YTOvRPEubr_jBnw9HnZNLrHy1Wkg7TuiJGKpoP1fs60',
  disclaimer:
    'Concept showcase only: phxsugarwax.com is not an operating sugaring studio, aesthetician practice, or commercial service. Only the domain registration is for sale — transfer through an escrow provider chosen by buyer and seller. Serious offers considered.',
} as const;

export const CF_IMAGES = {
  accountHash: '-sPAUAWeA405NiWJ0SNIQA',
  heroImageId: '483dfc61-9deb-4dd2-7d24-c0ad12633000',
} as const;

export function cfImageUrl(imageId: string, variant = 'public'): string {
  return `https://imagedelivery.net/${CF_IMAGES.accountHash}/${imageId}/${variant}`;
}

export const OG_IMAGE = cfImageUrl(CF_IMAGES.heroImageId);

export const ACQUISITION_MAILTO = `mailto:${SITE.email}?subject=Offer%3A%20phxsugarwax.com`;
