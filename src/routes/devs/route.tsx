import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { api } from '@/utils/api'
import type { ContributorsResponse } from '@/utils/types'
import { TeamMemberCard } from '@/components/devs'
import { SITE_CONFIG, generateBreadcrumbSchema } from '@/utils/seo'

const fetchDeveloperContributors = createServerFn({ method: 'GET' }).handler(
  async () => {
    const data = await api.get<ContributorsResponse>(
      'public/contributors?category=DEVELOPER',
    )

    return data
  },
)

export const Route = createFileRoute('/devs')({
  loader: () => fetchDeveloperContributors(),
  component: Devs,
  head: () => {
    const breadcrumbSchema = generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Tech Team', url: '/devs' },
    ])

    return {
      meta: [
        { title: 'Our Development Team - Student Developers | ITCC UI' },
        {
          name: 'description',
          content:
            "Meet the brilliant UI student developers behind ITCC's digital transformation. Built by students, for students - driving innovation in industrial training management.",
        },
        {
          name: 'keywords',
          content:
            'UI students, student developers, ITCC team, tech innovation, University of Ibadan developers, student projects Nigeria, react developers, frontend engineers',
        },
        {
          property: 'og:title',
          content: 'By Students, For Students - ITCC UI Tech Team',
        },
        {
          property: 'og:description',
          content:
            'Meet the student innovators revolutionizing SIWES management at University of Ibadan. From design to deployment, building solutions that matter.',
        },
        { property: 'og:image', content: '/opadare.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'ITCC UI Development Team' },
        { property: 'og:url', content: `${SITE_CONFIG.url}/devs` },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        {
          name: 'twitter:title',
          content: 'ITCC UI Tech Team - Student Innovators',
        },
        {
          name: 'twitter:description',
          content:
            '100% student-driven development team making SIWES seamless for thousands of UI students',
        },
        { name: 'twitter:image', content: '/opadare.jpg' },
      ],
      links: [{ rel: 'canonical', href: `${SITE_CONFIG.url}/devs` }],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(breadcrumbSchema),
        },
      ],
    }
  },
})

function Devs() {
  const data = Route.useLoaderData()

  return (
    <section className="relative py-20 md:py-32 overflow-hidden" id="tech-team">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgb(229, 231, 235, 0.3) 1px, transparent 1px),
              linear-gradient(to bottom, rgb(229, 231, 235, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-200/20 rounded-full blur-3xl animate-pulse delay-700" />
      <div className="absolute top-40 right-20 text-6xl opacity-10 animate-bounce delay-300">
        💻
      </div>
      <div className="absolute bottom-40 left-20 text-6xl opacity-10 animate-bounce delay-500">
        💡
      </div>

      <div className="relative mx-auto max-w-7xl px-4">
        {/* Team Lead Section */}
        <div className="mb-20 md:mb-28">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Driving Digital Innovation
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Leading the initiative to make the SIWES process as seamless and
              easy as possible for students and ITCC UI staff alike
            </p>
          </div>

          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg className="w-full h-full opacity-20" viewBox="0 0 400 300">
                <line
                  x1="200"
                  y1="120"
                  x2="100"
                  y2="280"
                  stroke="#000080"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
                <line
                  x1="200"
                  y1="120"
                  x2="200"
                  y2="280"
                  stroke="#000080"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
                <line
                  x1="200"
                  y1="120"
                  x2="300"
                  y2="280"
                  stroke="#000080"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              </svg>
            </div>

            <div className="relative z-10 bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#000080]">
              <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-[#000080] to-blue-600" />
              <div className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="relative group shrink-0">
                    <div className="absolute -inset-3 bg-linear-to-r from-[#000080] to-blue-600 rounded-full blur-lg opacity-10 group-hover:opacity-25 transition-opacity" />
                    <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-xl">
                      <img
                        src="/opadare.jpg"
                        alt="Engr Oluwaseun Opadare"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -top-2 -right-2 w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                      <span className="text-xl text-amber-600">⚡</span>
                    </div>
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-3xl md:text-4xl font-bold text-black mb-2">
                      Engr. Oluwaseun Opadare
                    </h3>
                    <p className="text-lg text-[#000080] font-semibold mb-4">
                      Project Manager & Team Lead
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      Building and coordinating the team, navigating challenges
                      as they arose, and maintaining continuity through
                      transitions to deliver on this initiative.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-12">
            <div className="flex flex-col items-center">
              <div className="w-1 h-12 bg-linear-to-b from-[#000080] to-transparent rounded-full mb-2" />
              <svg
                className="w-6 h-6 text-[#000080] animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
              <p className="mt-4 text-sm font-semibold text-gray-600">
                Empowering the team
              </p>
            </div>
          </div>
        </div>

        {/* Team Grid Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-gray-200">
            <span className="text-2xl">⚡</span>
            <span className="text-sm font-semibold text-[#000080]">
              Our Tech Team
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-black mb-6 leading-tight">
            By Students,
            <span className="block text-transparent bg-clip-text bg-linear-to-r from-[#000080] to-blue-600 mt-2">
              For Students
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Meet the brilliant student innovators contributing immensely to the
            success of our digital solutions. From concept to pixels and code.
          </p>

          <div className="flex flex-wrap justify-center gap-8 mt-12">
            <div className="text-center">
              <p className="text-4xl font-bold text-[#000080] mb-1">
                {data.results.length}
              </p>
              <p className="text-sm text-gray-600">Team Members</p>
            </div>
            <div className="hidden sm:block w-px h-12 bg-gray-300" />
            <div className="text-center">
              <p className="text-4xl font-bold text-[#000080] mb-1">100%</p>
              <p className="text-sm text-gray-600">Student-Driven</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {data.results.map((member, index) => (
            <TeamMemberCard key={index} contributor={member} />
          ))}
        </div>
      </div>
    </section>
  )
}
