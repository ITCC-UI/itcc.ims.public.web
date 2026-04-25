import { env } from '../../env'

export const SITE_CONFIG = {
  name: 'ITCC UI',
  tagline: 'Industrial Training Coordination Centre - University of Ibadan',
  description:
    'Official Landing Page for SIWES and SWEP industrial training at University of Ibadan. Connecting students with industry partners for transformative work experience.',
  url: env.PUBLIC_SITE_URL,
  logo: '/itcc.png',
  ogImage: '/itccOffice.webp',
  founded: 1972,
  studentsServed: 70000,
  industryPartners: 3000,
  location: {
    address: env.ITCC_ADDRESS || 'Ibadan, Oyo State, Nigeria',
    city: 'Ibadan',
    state: 'Oyo',
    country: 'Nigeria',
  },
  contact: {
    email: env.ITCC_EMAIL,
    phone: env.ITCC_PHONE,
  },
  socials: {
    facebook: env.SOCIAL_FACEBOOK,
    twitter: env.SOCIAL_TWITTER,
    linkedin: env.SOCIAL_LINKEDIN,
    youtube: env.SOCIAL_YOUTUBE,
    instagram: env.SOCIAL_INSTAGRAM,
    github: env.SOCIAL_GITHUB,
  },
  university: 'University of Ibadan',
}

export const generateOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_CONFIG.url}${SITE_CONFIG.logo}`,
  },
  foundingDate: String(SITE_CONFIG.founded),
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE_CONFIG.location.city,
    addressRegion: SITE_CONFIG.location.state,
    addressCountry: SITE_CONFIG.location.country,
  },
  contactPoint: SITE_CONFIG.contact.email
    ? {
        '@type': 'ContactPoint',
        email: SITE_CONFIG.contact.email,
        telephone: SITE_CONFIG.contact.phone,
        contactType: 'customer service',
      }
    : undefined,
  sameAs: Object.values(SITE_CONFIG.socials).filter(Boolean),
})

export const generateWebsiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  publisher: {
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_CONFIG.url}/search?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
})

export const generateBreadcrumbSchema = (
  items: { name: string; url: string }[],
) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${SITE_CONFIG.url}${item.url}`,
  })),
})

export const SEO_DEFAULTS = {
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    site: SITE_CONFIG.socials.twitter,
    creator: SITE_CONFIG.socials.twitter,
    card: 'summary_large_image',
  },
  openGraph: {
    siteName: SITE_CONFIG.name,
    locale: 'en_NG',
    type: 'website',
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.name,
      },
    ],
  },
}
