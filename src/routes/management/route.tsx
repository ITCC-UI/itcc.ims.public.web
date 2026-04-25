import { createFileRoute } from '@tanstack/react-router'
import { TeamCard, TEAMMEMBERS } from '@/components/management'
import { SITE_CONFIG, generateBreadcrumbSchema } from '@/utils/seo'

export const Route = createFileRoute('/management')({
  component: Management,
  head: () => {
    const breadcrumbSchema = generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Management Team', url: '/management' },
    ])

    return {
      meta: [
        {
          title:
            'Management Team - ITCC UI | Industrial Training Coordination Centre',
        },
        {
          name: 'description',
          content:
            'Meet the experienced leadership team at ITCC University of Ibadan. Led by Dr. A.O. Ojelabi (Director) and 4 Chief Coordinators managing SIWES programs across 30+ departments in Engineering, Sciences, and Agriculture.',
        },
        {
          name: 'keywords',
          content:
            'ITCC management, University of Ibadan SIWES, Dr. A.O. Ojelabi, ITCC director, industrial coordinators, SIWES coordination, UI industrial training, J.O. Oyedokun, K.O. Fasola, T.A. Olaoye, O.B. Opadare, ITCC staff',
        },
        {
          property: 'og:title',
          content: 'ITCC Management Team - Leadership in Industrial Training',
        },
        {
          property: 'og:description',
          content:
            'Experienced team coordinating industrial training for UI students. Dr. A.O. Ojelabi leads our directors and coordinators managing SIWES across Engineering, Sciences, and Agriculture departments.',
        },
        { property: 'og:image', content: '/itccOffice.webp' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'ITCC UI Management Team' },
        { property: 'og:url', content: `${SITE_CONFIG.url}/management` },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        {
          name: 'twitter:title',
          content: 'ITCC Management Team - University of Ibadan',
        },
        {
          name: 'twitter:description',
          content:
            'Meet the leadership coordinating industrial training programs for UI students. Experienced team managing SIWES across 30+ departments.',
        },
        { name: 'twitter:image', content: '/itccOffice.webp' },
      ],
      links: [{ rel: 'canonical', href: `${SITE_CONFIG.url}/management` }],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(breadcrumbSchema),
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'ITCC UI Management Team',
            description:
              'Meet the leadership team at ITCC University of Ibadan',
            url: `${SITE_CONFIG.url}/management`,
            mainEntity: {
              '@type': 'Organization',
              name: SITE_CONFIG.name,
              member: TEAMMEMBERS.map((member) => ({
                '@type': 'Person',
                name: member.name,
                jobTitle: member.title,
                worksFor: {
                  '@type': 'Organization',
                  name: SITE_CONFIG.name,
                },
              })),
            },
          }),
        },
      ],
    }
  },
})

function Management() {
  return (
    <div>
      <section id="hero">
        <div className="relative h-[70vh] min-h-[420px] w-full">
          <img
            src="/itccOffice.webp"
            alt="ITCC Management Team"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="relative z-10 flex h-full items-center">
            <div className="mx-auto max-w-7xl px-4">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gray-200">
                Management Team
              </p>

              <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                Meet Our Organisational leadership
              </h1>
            </div>
          </div>
        </div>
      </section>
      <section id="team">
        <div className="bg-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="mb-12 text-center text-3xl font-bold text-black">
              Our Management Team
            </h2>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {TEAMMEMBERS.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
