import { FacultyCard } from '@/components/entities'
import { api } from '@/utils/api'
import { FacultiesResponse } from '@/utils/types'
import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { SITE_CONFIG, generateBreadcrumbSchema } from '@/utils/seo'

const fetchFaculties = createServerFn({ method: 'GET' }).handler(async () => {
  const data = await api.get<FacultiesResponse>(
    '/public/programmes/faculty/departments/',
  )

  return data
})

export const Route = createFileRoute('/entities')({
  loader: () => fetchFaculties(),
  component: Entities,
  head: ({ loaderData }) => {
    const data = loaderData as FacultiesResponse | undefined
    const facultyCount = data?.count ?? 0
    const totalDepartments =
      data?.results.reduce(
        (acc: number, f: { departments: unknown[] }) =>
          acc + f.departments.length,
        0,
      ) ?? 0

    const breadcrumbSchema = generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Faculties & Departments', url: '/entities' },
    ])

    return {
      meta: [
        {
          title: `Faculties & Departments - ${facultyCount} Faculties, ${totalDepartments} Departments | ITCC UI`,
        },
        {
          name: 'description',
          content: `Explore ${facultyCount} faculties and ${totalDepartments} departments offering SIWES industrial training at University of Ibadan. From Engineering to Arts, Law to Agriculture - find your field.`,
        },
        {
          name: 'keywords',
          content:
            'UI faculties, SIWES departments, University of Ibadan colleges, engineering SIWES, computing industrial training, pharmacy SIWES, law industrial attachment, agriculture training UI, faculty of sciences, faculty of engineering',
        },
        {
          property: 'og:title',
          content: `All UI Faculties (${facultyCount}) Participating in SIWES - ITCC`,
        },
        {
          property: 'og:description',
          content: `${facultyCount} faculties, ${totalDepartments} departments, 100% academic coverage. Discover industrial training opportunities across every field at University of Ibadan.`,
        },
        { property: 'og:image', content: '/engine.webp' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'UI Faculties and Departments' },
        { property: 'og:url', content: `${SITE_CONFIG.url}/entities` },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        {
          name: 'twitter:title',
          content: 'SIWES Across All UI Faculties - ITCC',
        },
        {
          name: 'twitter:description',
          content:
            'From Computing to Pharmacy, Engineering to Social Sciences - 3,000+ students annually gaining industry experience',
        },
        { name: 'twitter:image', content: '/engine.webp' },
      ],
      links: [{ rel: 'canonical', href: `${SITE_CONFIG.url}/entities` }],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(breadcrumbSchema),
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `UI Faculties and Departments - ${facultyCount} Faculties, ${totalDepartments} Departments`,
            description: `Explore ${facultyCount} faculties and ${totalDepartments} departments offering SIWES at University of Ibadan`,
            url: `${SITE_CONFIG.url}/entities`,
            mainEntity: {
              '@type': 'CollegeOrUniversity',
              name: SITE_CONFIG.university,
              address: {
                '@type': 'PostalAddress',
                addressLocality: SITE_CONFIG.location.city,
                addressRegion: SITE_CONFIG.location.state,
                addressCountry: SITE_CONFIG.location.country,
              },
            },
          }),
        },
      ],
    }
  },
})

function Entities() {
  const { results: faculties, count } = Route.useLoaderData()

  const totalDepartments = faculties.reduce(
    (acc, f) => acc + f.departments.length,
    0,
  )

  return (
    <section
      className="py-20 md:py-32 bg-linear-to-b from-gray-50 via-white to-gray-50"
      id="faculties"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-50 rounded-full">
            <span className="text-sm font-semibold text-[#000080]">
              Academic Coverage
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Faculties & Departments
            <span className="block text-[#000080] mt-2">
              Participating in SIWES
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Industrial training opportunities across diverse fields of study at
            the University of Ibadan. Explore the faculties and departments
            where students gain real-world experience.
          </p>

          <p className="hidden md:block mt-6 text-sm text-gray-500 italic">
            💡 Hover over any card to view departments
          </p>
          <p className="md:hidden mt-6 text-sm text-gray-500 italic">
            👆 Tap any card to view departments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculties.map((faculty) => (
            <FacultyCard key={faculty.id} faculty={faculty} />
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <p className="text-4xl font-bold text-[#000080] mb-2">{count}</p>
            <p className="text-sm text-gray-600">Faculties</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-[#000080] mb-2">
              {totalDepartments}
            </p>
            <p className="text-sm text-gray-600">Departments</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-[#000080] mb-2">100%</p>
            <p className="text-sm text-gray-600">Coverage</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-[#000080] mb-2">3k+</p>
            <p className="text-sm text-gray-600">Students Annually</p>
          </div>
        </div>
      </div>
    </section>
  )
}
