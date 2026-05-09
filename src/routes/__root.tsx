import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import {
  SITE_CONFIG,
  generateOrganizationSchema,
  generateWebsiteSchema,
} from '@/utils/seo'

import appCss from '../styles.css?url'
import { Footer, Navbar, NotFound } from '@/components/common'

export const Route = createRootRoute({
  head: () => {
    const orgSchema = generateOrganizationSchema()
    const websiteSchema = generateWebsiteSchema()

    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'robots',
          content:
            'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        },
        { name: 'googlebot', content: 'index, follow' },
        { name: 'author', content: SITE_CONFIG.name },
        { name: 'generator', content: 'TanStack Start' },
        { name: 'theme-color', content: '#000080' },
        { property: 'og:site_name', content: SITE_CONFIG.name },
        { property: 'og:locale', content: 'en_NG' },
        { property: 'og:type', content: 'website' },
        { property: 'fb:app_id', content: '' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@ITCCUI' },
        { name: 'twitter:creator', content: '@ITCCUI' },
        { name: 'geo.region', content: 'NG-OY' },
        { name: 'geo.placename', content: 'Ibadan' },
        { name: 'ICBM', content: '7.3969, 3.5430' },
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        { rel: 'icon', href: '/favicon.ico', type: 'image/x-icon' },
        { rel: 'canonical', href: SITE_CONFIG.url },
        { rel: 'alternate', href: `${SITE_CONFIG.url}/zh`, hrefLang: 'zh' },
        { rel: 'alternate', href: `${SITE_CONFIG.url}/yo`, hrefLang: 'yo' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'dns-prefetch', href: 'https://fonts.gstatic.com' },
        { rel: 'manifest', href: '/manifest.json' },
      ],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(orgSchema),
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify(websiteSchema),
        },
      ],
    }
  },

  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Navbar />
        <div className="overflow-y-scroll mt-3 min-h-screen">{children}</div>
        <Footer />
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
