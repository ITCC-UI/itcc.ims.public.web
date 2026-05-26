import { NotFound } from '@/components/common'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { env } from '../../env'
import { SITE_CONFIG, generateBreadcrumbSchema } from '@/utils/seo'

export const Route = createFileRoute('/')({
  component: Home,
  head: () => {
    const breadcrumbSchema = generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
    ])

    return {
      meta: [
        {
          title:
            'ITCC UI - Industrial Training Coordination Centre | University of Ibadan',
        },
        {
          name: 'description',
          content:
            'Official portal for SIWES and SWEP industrial training at University of Ibadan. Connecting 70,000+ students with 3,000+ industry partners since 1972. Start your industrial experience today.',
        },
        {
          name: 'keywords',
          content:
            'SIWES, SWEP, University of Ibadan, UI, industrial training, student work experience, ITCC, internship, Nigeria, ITF, industrial attachment, UI DLC, UI Regular, SIWES registration, ITCC portal',
        },
        { name: 'author', content: SITE_CONFIG.name },
        { name: 'robots', content: 'index, follow' },
        {
          property: 'og:title',
          content: 'ITCC UI - Start Your Industrial Experience',
        },
        {
          property: 'og:description',
          content:
            'Empowering UI students through SIWES and SWEP programmes. Quality education, hands-on training, and industry-ready skills for the future.',
        },
        { property: 'og:image', content: '/itccOffice.webp' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        {
          property: 'og:image:alt',
          content: 'ITCC UI - Industrial Training Coordination Centre',
        },
        { property: 'og:url', content: SITE_CONFIG.url },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: SITE_CONFIG.name },
        { property: 'article:published_time', content: '2024-01-01' },
        {
          property: 'article:modified_time',
          content: new Date().toISOString(),
        },
        { name: 'twitter:card', content: 'summary_large_image' },
        {
          name: 'twitter:title',
          content: 'ITCC UI - Industrial Training Coordination Centre',
        },
        {
          name: 'twitter:description',
          content:
            'Official SIWES and SWEP portal for University of Ibadan students. 70,000+ students trained since 1972.',
        },
        { name: 'twitter:image', content: '/students.webp' },
        { name: 'twitter:image:alt', content: 'ITCC UI Students' },
      ],
      links: [{ rel: 'canonical', href: SITE_CONFIG.url }],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(breadcrumbSchema),
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'ITCC UI - Home',
            description:
              'Official SIWES and SWEP industrial training portal for University of Ibadan',
            url: SITE_CONFIG.url,
            isPartOf: {
              '@type': 'WebSite',
              name: SITE_CONFIG.name,
              url: SITE_CONFIG.url,
            },
          }),
        },
      ],
    }
  },
  notFoundComponent: NotFound,
})

const RotatingLogo = ({ src, alt = 'Logo' }: { src: string; alt: string }) => {
  return (
    <div className="inline-block">
      <picture className="p-7 flex items-center rounded-full bg-gray-100">
        <img
          src={src}
          className="max-h-[100px]  max-w-[100px] shrink-0 animate-spin-slow"
          alt={alt}
        />
      </picture>

      <style>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  )
}

function Home() {
  const [open, setOpen] = useState<'swep' | 'siwes' | null>(null)

  return (
    <div className="mt-32 ">
      <section className="max-w-7xl mx-auto px-3" id="hero">
        <div className="flex lg:flex-col flex-col-reverse gap-7 items-center">
          <>
            <div className="flex flex-col gap-6 lg:hidden px-6 py-8">
              <div className="flex flex-col leading-none">
                <h1 className="text-5xl font-black text-black uppercase">
                  Start
                </h1>
                <h1 className="text-5xl font-black text-black uppercase">
                  Your
                </h1>
                <h1 className="text-5xl font-black text-[#000080] uppercase">
                  Industrial
                </h1>
                <h1 className="text-5xl font-black text-black uppercase">
                  Experience
                </h1>
              </div>

              <p className="text-sm text-gray-800 leading-relaxed max-w-[320px] font-medium">
                Empowering students through quality education, hands-on
                training, and industry-ready skills for the future.
              </p>

              <button
                onClick={() => {
                  document.getElementById('welcome')?.scrollIntoView({
                    behavior: 'smooth',
                  })
                }}
                className="bg-[#000080] text-white font-bold text-sm uppercase tracking-wide py-4 px-8 w-full max-w-70 hover:bg-[#000066] transition-colors"
              >
                Explore
              </button>

              <div className="self-center mt-4">
                <RotatingLogo src="/ui-logo.png" alt="UI Logo" />
              </div>
            </div>
            <div className="hidden lg:flex flex-col gap-4">
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-12">
                <h1 className="text-4xl capitalize lg:text-8xl font-extrabold text-black leading-tight lg:leading-none whitespace-nowrap">
                  The Full
                </h1>

                <div className="lg:flex-1 lg:max-w-md">
                  <p className="text-base text-gray-600 leading-relaxed ">
                    Empowering students through quality education, hands-on
                    training, and industry-ready skills for the future.
                  </p>
                </div>
              </div>

              <span className="flex items-center gap-2 ">
                <RotatingLogo src="/ui-logo.png" alt="UI Logo" />
                <span className="text-4xl capitalize lg:text-8xl font-extrabold text-black  flex items-center gap-1">
                  <p className="text-[#000080] ">industrial</p>
                  <p className="text-black">experience</p>
                </span>
              </span>
            </div>
          </>
          <div className="  relative w-full max-w-5xl mx-auto">
            <svg
              viewBox="0 0 1000 600"
              className="absolute inset-0 h-0 w-0"
              aria-hidden
            >
              <defs>
                <clipPath id="customCurve" clipPathUnits="objectBoundingBox">
                  <path
                    d="
    M0.05,0
    H0.95
    C0.98,0 1,0.04 1,0.08
    V0.4
    C1,0.55 0.96,0.65 0.94,0.75
    C0.92,0.85 0.94,0.92 0.92,0.92
    H0.88
    C0.85,0.92 0.83,0.96 0.83,1
    H0.15
    C0.12,1 0.1,0.98 0.1,0.95
    L0.1,0.92
    C0.1,0.88 0.06,0.84 0,0.84
    V0.08
    C0,0.04 0.02,0 0.05,0
    Z
  "
                  />
                </clipPath>
              </defs>
            </svg>

            <img
              src="/students.webp"
              alt="Students"
              className="w-full h-auto object-cover"
              loading="eager"
              style={{
                clipPath: 'url(#customCurve)',
              }}
            />
          </div>
        </div>
      </section>

      <section className="mt-20 md:mt-48 max-w-7xl mx-auto px-3" id="welcome">
        <div className="flex flex-col md:flex-row">
          <div className="flex flex-col-reverse md:flex-row gap-8 md:gap-12 items-center">
            <div className="md:basis-3/5 flex flex-col gap-6">
              <h2 className="text-black text-7xl font-light italic -ml-2 -mb-4 tracking-wide">
                Wel<span className="text-[#000080]">come</span>
              </h2>

              <div className="border-l-4 border-[#000080] pl-6 py-2">
                <p className="text-gray-700 text-lg leading-relaxed">
                  The Students' Industrial Training programme at the University
                  of Ibadan was established in 1972 with the creation of the
                  Industrial Coordination Unit under the Institute of Applied
                  Science and Technology. Modeled after the University of
                  Waterloo's Cooperative Education system, the programme was
                  initially coordinated by Canadian experts supported by the
                  Canadian International Development Agency (CIDA). In 1996, the
                  Unit became a University Centre and was renamed the Industrial
                  Training Coordinating Centre (ITCC). The Centre now oversees
                  the coordination of SIWES across participating Faculties,
                  bridging academic learning with practical industrial
                  experience.
                </p>
              </div>
            </div>

            <div className="relative w-full md:basis-2/5 md:max-w-md">
              <svg
                viewBox="0 0 1000 600"
                className="absolute inset-0 h-0 w-0"
                aria-hidden
              >
                <defs>
                  <clipPath id="customCurve" clipPathUnits="objectBoundingBox">
                    <path
                      d="
              M0.05,0
              H0.95
              C0.98,0 1,0.04 1,0.08
              V0.4
              C1,0.55 0.96,0.65 0.94,0.75
              C0.92,0.85 0.94,0.92 0.92,0.92
              H0.88
              C0.85,0.92 0.83,0.96 0.83,1
              H0.15
              C0.12,1 0.1,0.98 0.1,0.95
              L0.1,0.92
              C0.1,0.88 0.06,0.84 0,0.84
              V0.08
              C0,0.04 0.02,0 0.05,0
              Z
            "
                    />
                  </clipPath>
                </defs>
              </svg>

              <img
                src="/director.jpg"
                alt="Director"
                className="w-full h-auto max-h-96 object-cover bg-gray-200"
                loading="lazy"
                style={{
                  clipPath: 'url(#customCurve)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20 md:mt-48" id="programmes">
        <div className="bg-gray-100 py-16">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="mb-12 text-center text-3xl font-bold text-black">
              Discover Our Programmes
            </h2>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-stretch">
              <div className="flex flex-col justify-center rounded-lg bg-white p-6 text-center shadow-sm">
                <h3 className="mb-3 text-lg font-semibold text-[#000080]">
                  UI REGULAR
                </h3>
                <p className="text-sm text-gray-600">
                  Structured industrial training for regular University of
                  Ibadan students, aligned with academic and industry standards.
                </p>
              </div>

              <div className="rounded-lg bg-[#000080] p-6 text-white shadow-md">
                <h3 className="mb-6 text-center text-xl font-semibold">
                  Core Training Programmes
                </h3>

                <button
                  onClick={() => setOpen(open === 'swep' ? null : 'swep')}
                  className="mb-4 w-full rounded-md bg-white px-4 py-3 text-left font-medium text-[#000080] transition-all duration-200 hover:shadow-md hover:scale-[1.02] flex items-center justify-between"
                >
                  <span>SWEP — Student Work Experience Programme</span>
                  <svg
                    className={`w-5 h-5 transition-transform duration-300 ${
                      open === 'swep' ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    open === 'swep'
                      ? 'max-h-96 mb-6 opacity-100'
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="rounded-md bg-white px-4 py-3 text-sm text-gray-700 shadow-inner">
                    <p className="mb-2">
                      A compulsory industrial training programme for 200 Level
                      students, designed to introduce them to industrial
                      practices.
                    </p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Duration: 2 Months</li>
                      <li>Industry orientation & safety</li>
                      <li>Professional work culture</li>
                    </ul>
                  </div>
                </div>

                <button
                  onClick={() => setOpen(open === 'siwes' ? null : 'siwes')}
                  className="w-full rounded-md bg-white px-4 py-3 text-left font-medium text-[#000080] transition-all duration-200 hover:shadow-md hover:scale-[1.02] flex items-center justify-between"
                >
                  <span>
                    SIWES — Students' Industrial Work Experience Scheme
                  </span>
                  <svg
                    className={`w-5 h-5 transition-transform duration-300 ${
                      open === 'siwes' ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    open === 'siwes'
                      ? 'max-h-96 mt-4 opacity-100'
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="rounded-md bg-white px-4 py-3 text-sm text-gray-700 shadow-inner">
                    <p className="mb-2">
                      An advanced industrial attachment for 300 Level students
                      and above, bridging academic learning with real-world
                      industry experience.
                    </p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Duration: 3months - 1 semester</li>
                      <li>Hands-on industry exposure</li>
                      <li>Skill & professional development</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center rounded-lg bg-white p-6 text-center shadow-sm">
                <h3 className="mb-3 text-lg font-semibold text-[#000080]">
                  UI DLC
                </h3>
                <p className="text-sm text-gray-600">
                  Flexible industrial training pathways for UI Distance Learning
                  Centre (DLC) students, ensuring equal access to industry
                  experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20 md:mt-28 max-w-7xl mx-auto px-3" id="mission">
        <div className="mx-auto max-w-4xl px-4 py-12">
          <h2 className="mb-6 text-center text-2xl font-bold capitalize text-black sm:text-3xl">
            Discover Our Mission & Story
          </h2>

          <p className="mx-auto mb-12 max-w-3xl text-center text-sm leading-relaxed text-gray-600 sm:text-base">
            Established to support the industrial training needs of students,
            our Centre has grown into a vital link between the University and
            industry. Over the years, we have partnered with organizations
            across various sectors to ensure students gain meaningful work
            experience that aligns with their fields of study. Through
            programmes such as SWEP and SIWES, we continue to empower students
            with the skills, discipline, and professional values required to
            thrive in an evolving workforce.
          </p>

          <div className="flex flex-col items-center justify-center gap-10 sm:flex-row">
            <div className="text-center">
              <p className="text-4xl font-extrabold text-[#000080]">70k+</p>
              <p className="mt-2 text-sm font-medium text-black">
                Students helped in training
              </p>
            </div>

            <div className="hidden h-12 w-px bg-gray-300 sm:block" />

            <div className="text-center">
              <p className="text-4xl font-extrabold text-[#000080]">3k+</p>
              <p className="mt-2 text-sm font-medium text-black">
                Organisations partnered with
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <div className="relative mx-auto max-w-5xl">
            <svg
              className="absolute h-0 w-0"
              viewBox="0 0 1000 1000"
              aria-hidden
            >
              <defs>
                <clipPath id="mainCurve" clipPathUnits="objectBoundingBox">
                  <path
                    d="
                M0.05,0
                H0.85
                C0.92,0 1,0.08 1,0.15
                V0.85
                C1,0.92 0.92,1 0.85,1
                H0.15
                C0.08,1 0,0.92 0,0.85
                V0.15
                C0,0.08 0.02,0 0.05,0
                Z
              "
                  />
                </clipPath>

                <clipPath id="subCurve" clipPathUnits="objectBoundingBox">
                  <path
                    d="
                M0.08,0
                H0.92
                C0.96,0 1,0.04 1,0.08
                V0.92
                C1,0.96 0.96,1 0.92,1
                H0.08
                C0.04,1 0,0.96 0,0.92
                V0.08
                C0,0.04 0.04,0 0.08,0
                Z
              "
                  />
                </clipPath>
              </defs>
            </svg>

            <div className="flex flex-col gap-4 md:hidden px-4">
              <img
                src="/industry.webp"
                alt="Main"
                className="w-full object-cover rounded-2xl bg-gray-200"
                loading="lazy"
              />
              <img
                src="/student.webp"
                alt="Sub"
                className="w-full object-cover rounded-xl shadow-lg bg-gray-200"
                loading="lazy"
              />
            </div>

            <div className="hidden md:block relative pb-12">
              <img
                src="/industry.webp"
                alt="Main"
                className="w-full object-cover"
                style={{
                  clipPath: 'url(#mainCurve)',
                }}
              />

              <div className="absolute -bottom-10 -left-10 w-72 lg:w-80 xl:w-96">
                <img
                  src="/student.webp"
                  alt="Sub"
                  className="w-full object-cover shadow-xl bg-gray-200"
                  loading="lazy"
                  style={{
                    clipPath: 'url(#subCurve)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20 md:mt-28" id="students">
        <div className="bg-linear-to-b from-gray-50 to-white py-16">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-2xl font-bold text-black sm:text-3xl">
                From Learning to Professional Practice
              </h2>
              <p className="mx-auto max-w-2xl text-sm text-gray-600 sm:text-base">
                Our industrial training programmes guide students through a
                structured journey — from academic learning to hands-on
                experience and professional presentation.
              </p>

              <div className="mt-12 text-center">
                <div className="flex flex-wrap justify-center items-center gap-3 rounded-full bg-gray-100 px-6 py-3 md:w-fit md:mx-auto">
                  <span className="text-sm font-medium text-gray-700">
                    Academic Learning
                  </span>
                  <svg
                    className="h-5 w-5 text-[#000080]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z" />
                  </svg>
                  <span className="text-sm font-semibold text-[#000080]">
                    Real-World Training
                  </span>
                  <svg
                    className="h-5 w-5 text-emerald-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z" />
                  </svg>
                  <span className="text-sm font-semibold text-emerald-600">
                    Industry-Ready Professionals
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:hidden grid grid-cols-12 grid-rows-6 gap-2 h-[600px]">
              <div className="col-span-7 row-span-3 overflow-hidden rounded-2xl">
                <img
                  src="/itStudents.webp"
                  alt="Students training"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-5 row-span-2 overflow-hidden rounded-2xl">
                <img
                  src="/itStudentPresenting.jpg"
                  alt="Students presenting"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-5 row-span-1 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork.webp"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-4 row-span-2 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork2.webp"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-4 row-span-2 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork3.webp"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-4 row-span-2 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork4.jpg"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-6 row-span-1 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork5.webp"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-6 row-span-1 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork6.webp"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="hidden lg:grid grid-cols-12 grid-rows-5 gap-3 h-[700px]">
              <div className="col-span-3 row-span-2 overflow-hidden rounded-2xl">
                <img
                  src="/itStudents.webp"
                  alt="Students training"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-6 row-span-3 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork6.webp"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-3 row-span-2 overflow-hidden rounded-2xl">
                <img
                  src="/itStudentPresenting.jpg"
                  alt="Students presenting"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-3 row-span-1 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork2.webp"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="col-span-3 row-span-3 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork3.webp"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-4 row-span-2 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork4.webp"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-2 row-span-2 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork5.webp"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-3 row-span-2 overflow-hidden rounded-2xl">
                <img
                  src="/manAtWork.webp"
                  alt="Man at work"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-20 md:mt-28" id="commitment">
        <div className="bg-linear-to-b from-white via-gray-50 to-white py-20 md:py-32">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center lg:gap-20">
              {/* Text Content */}
              <div className="order-2 lg:order-1">
                <div className="inline-block mb-4 px-4 py-2 bg-blue-50 rounded-full">
                  <span className="text-sm font-semibold text-[#000080]">
                    Innovation in Action
                  </span>
                </div>

                <h2 className="mb-6 text-4xl font-bold text-black sm:text-5xl lg:text-6xl leading-tight">
                  Your Training Journey,
                  <span className="block text-[#000080] mt-2">Simplified</span>
                </h2>

                <p className="mb-6 text-lg leading-relaxed text-gray-600 sm:text-xl">
                  At ITCC UI, we're committed to making the industrial training
                  experience seamless through innovation, accessibility, and
                  unwavering in-person support.
                </p>

                <p className="mb-8 text-base leading-relaxed text-gray-600 sm:text-lg">
                  Our dedicated student portal transforms how you manage your
                  training — from application to completion. Real-time updates,
                  instant communication, and all your training resources in one
                  place.
                </p>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100">
                      <span className="text-2xl">⚡</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-black">
                        Lightning Fast
                      </p>
                      <p className="text-xs text-gray-600">
                        Instant access anywhere
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-100">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-black">
                        Simple & Clear
                      </p>
                      <p className="text-xs text-gray-600">
                        Everything you need
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={env.STUDENT_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white px-6 py-3 bg-[#000080] ..."
                >
                  <span>Experience the Portal</span>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </a>

                <p className="mt-8 text-sm italic text-gray-500 border-l-4 border-[#000080] pl-4">
                  "Building efficient systems. Supporting students.
                  Strengthening outcomes."
                </p>
              </div>

              <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
                <div className="relative group">
                  <img
                    src="/iphone.webp"
                    alt="ITCC student portal interface"
                    className="h-full w-full object-cover rounded-4xl  bg-gray-200"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="mt-20 pt-12 border-t border-gray-200">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <p className="text-3xl font-bold text-[#000080] mb-2">100%</p>
                  <p className="text-sm text-gray-600">Digital Access</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#000080] mb-2">24/7</p>
                  <p className="text-sm text-gray-600">Portal Availability</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#000080] mb-2">
                    Real-time
                  </p>
                  <p className="text-sm text-gray-600">Updates & Support</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#000080] mb-2">
                    Seamless
                  </p>
                  <p className="text-sm text-gray-600">Training Journey</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
