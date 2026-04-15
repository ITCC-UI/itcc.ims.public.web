import { createFileRoute } from '@tanstack/react-router'
import { SITE_CONFIG, generateBreadcrumbSchema } from '@/utils/seo'

export const Route = createFileRoute('/stakeholders')({
  component: Stakeholders,
  head: () => {
    const breadcrumbSchema = generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Stakeholders', url: '/stakeholders' },
    ])

    return {
      meta: [
        {
          title:
            'SIWES Stakeholders & Partners - ITCC UI | University of Ibadan',
        },
        {
          name: 'description',
          content:
            'Discover the SIWES ecosystem: Federal Government (ITF funding, Decree 47), ITF (policies, allowances, insurance), NUC (standards), UI ITCC (coordination), industry employers (3,000+ partners), and your role as a student. Learn how everyone works together for your success.',
        },
        {
          name: 'keywords',
          content:
            'SIWES stakeholders, ITF Nigeria, Industrial Training Fund, NUC SIWES, Federal Government SIWES, Decree 47 1971, SIWES partners, industry employers, SIWES coordination, student responsibilities, SIWES allowance, SIWES insurance, University of Ibadan partners, ITCC stakeholders, SIWES ecosystem, training partners Nigeria',
        },
        {
          property: 'og:title',
          content:
            'SIWES Stakeholders - The Complete Support Ecosystem | ITCC UI',
        },
        {
          property: 'og:description',
          content:
            'Meet the stakeholders behind your SIWES success: Government funding, ITF coordination, NUC standards, UI ITCC support, and 3,000+ industry partners. Everyone plays a role in your training journey.',
        },
        { property: 'og:image', content: '/stakeholders.webp' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'SIWES Stakeholders Ecosystem' },
        { property: 'og:url', content: `${SITE_CONFIG.url}/stakeholders` },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        {
          name: 'twitter:title',
          content: 'SIWES Stakeholders - Who Supports Your Training',
        },
        {
          name: 'twitter:description',
          content:
            'From government funding to industry partners: discover the complete ecosystem supporting UI students through SIWES. Your success is a team effort.',
        },
        { name: 'twitter:image', content: '/stakeholders.webp' },
      ],
      links: [{ rel: 'canonical', href: `${SITE_CONFIG.url}/stakeholders` }],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(breadcrumbSchema),
        },
      ],
    }
  },
})

function Stakeholders() {
  return (
    <section
      className="py-20 md:py-32 bg-linear-to-b from-white via-gray-50 to-white"
      id="stakeholders"
    >
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-50 rounded-full">
            <span className="text-sm font-semibold text-[#000080]">
              The SIWES Ecosystem
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            It Takes a <span className="text-[#000080]">Village</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            SIWES succeeds because of coordinated efforts across government,
            institutions, industry, and students. Here's how everyone
            contributes to your training journey.
          </p>
        </div>

        <div className="mb-20">
          <div className="relative max-w-5xl mx-auto">
            <div className="relative z-10 flex justify-center mb-12 md:mb-0">
              <div className="relative group">
                <div className="absolute -inset-4 bg-linear-to-r from-[#000080] to-blue-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition duration-300" />
                <div className="relative bg-white rounded-full p-8 shadow-2xl border-4 border-[#000080]">
                  <div className="text-center">
                    <div className="text-5xl mb-3">🎓</div>
                    <h3 className="text-2xl font-bold text-[#000080]">YOU</h3>
                    <p className="text-sm text-gray-600 mt-1">The Student</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 800 600">
                <line
                  x1="400"
                  y1="300"
                  x2="150"
                  y2="150"
                  stroke="#000080"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.3"
                />
                <line
                  x1="400"
                  y1="300"
                  x2="650"
                  y2="150"
                  stroke="#000080"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.3"
                />
                <line
                  x1="400"
                  y1="300"
                  x2="150"
                  y2="450"
                  stroke="#000080"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.3"
                />
                <line
                  x1="400"
                  y1="300"
                  x2="650"
                  y2="450"
                  stroke="#000080"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.3"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#000080]">
            <div className="flex items-start gap-4 mb-6">
              <div className="shrink-0 w-16 h-16 bg-linear-to-br from-red-100 to-red-200 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                🏛️
              </div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">
                  Federal Government
                </h3>
                <p className="text-sm text-gray-500">Policy & Funding</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Provides funding through ITF for the scheme
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Mandates all Ministries and Companies to accept students per
                  Decree No. 47 (1971)
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Enforces penalties for non-compliance with attachment
                  requirements
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-500 italic">
                Legal backing ensures your training opportunities
              </p>
            </div>
          </div>

          <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#000080]">
            <div className="flex items-start gap-4 mb-6">
              <div className="shrink-0 w-16 h-16 bg-linear-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                ⚙️
              </div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">
                  Industrial Training Fund (ITF)
                </h3>
                <p className="text-sm text-gray-500">Coordination Hub</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Formulates SIWES policies and guidelines
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Organizes orientation programmes for students
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Disburses allowances and provides insurance coverage
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Supervises students and assists with placements
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-500 italic">
                Your primary support system throughout attachment
              </p>
            </div>
          </div>

          <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#000080]">
            <div className="flex items-start gap-4 mb-6">
              <div className="shrink-0 w-16 h-16 bg-linear-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                🎯
              </div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">NUC</h3>
                <p className="text-sm text-gray-500">University Standards</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Ensures establishment of SIWES Units in universities
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Develops and monitors job specifications
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Maintains National minimum academic standards
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-500 italic">
                Ensures quality and consistency across universities
              </p>
            </div>
          </div>

          <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#000080]">
            <div className="flex items-start gap-4 mb-6">
              <div className="shrink-0 w-16 h-16 bg-linear-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                🏫
              </div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">
                  Your Institution (ITCC, UI)
                </h3>
                <p className="text-sm text-gray-500">Direct Support</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Appoints coordinators and supporting staff
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Identifies placement opportunities with employers
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Supervises students and signs logbooks
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Organizes orientation in collaboration with ITF
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-500 italic">
                Your home base - we're with you every step
              </p>
            </div>
          </div>

          <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#000080]">
            <div className="flex items-start gap-4 mb-6">
              <div className="shrink-0 w-16 h-16 bg-linear-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                🏢
              </div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">
                  Employers
                </h3>
                <p className="text-sm text-gray-500">Industry Partners</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Accept students for industrial attachment
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Provide welfare services and access to facilities
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Appoint industry-based supervisors
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-gray-700">
                  Participate in student assessment
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-500 italic">
                Your gateway to real-world experience
              </p>
            </div>
          </div>

          <div className="group bg-linear-to-br from-[#000080]/70 to-blue-600 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-white">
            <div className="flex items-start gap-4 mb-6">
              <div className="shrink-0 w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                ✨
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Your Role</h3>
                <p className="text-sm text-blue-100">
                  Responsibilities & Excellence
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-white/30 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-white/90">
                  Attend orientation before attachment
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-white/30 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-white/90">
                  Be punctual, diligent, and professional
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-white/30 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-white/90">
                  Complete logbooks and required documentation
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="shrink-0 w-5 h-5 rounded-full bg-white/30 flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <p className="text-sm text-white/90">
                  Respect rules and protect employer property
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-sm font-semibold text-white">
                Your commitment drives your success 🚀
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center max-w-3xl mx-auto">
          <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-[#000080]/10">
            <h3 className="text-2xl font-bold text-black mb-4">
              Together, We Build Your Future
            </h3>
            <p className="text-gray-600 mb-6">
              Every stakeholder plays a crucial role in making your industrial
              training a transformative experience. With this ecosystem behind
              you, success is inevitable.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-white rounded-full text-sm font-medium text-[#000080] shadow-sm">
                Coordinated
              </span>
              <span className="px-4 py-2 bg-white rounded-full text-sm font-medium text-[#000080] shadow-sm">
                Comprehensive
              </span>
              <span className="px-4 py-2 bg-white rounded-full text-sm font-medium text-[#000080] shadow-sm">
                Committed
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
