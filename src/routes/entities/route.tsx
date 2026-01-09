import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/entities')({
  component: Entities,
  head: () => ({
    meta: [
      {
        title: 'Faculties & Departments - SIWES Programmes | ITCC UI',
      },
      {
        name: 'description',
        content:
          'Explore 13 faculties and 80+ departments offering SIWES industrial training at University of Ibadan. From Engineering to Arts, Law to Agriculture - find your field.',
      },
      {
        property: 'og:title',
        content: 'All UI Faculties Participating in SIWES - ITCC',
      },
      {
        property: 'og:description',
        content:
          '13 faculties, 80+ departments, 100% academic coverage. Discover industrial training opportunities across every field at University of Ibadan.',
      },
      {
        property: 'og:image',
        content: '/engine.webp',
      },
      {
        property: 'og:url',
        content: 'https://itcc.ui.edu.ng/faculties',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: 'SIWES Across All UI Faculties - ITCC',
      },
      {
        name: 'twitter:description',
        content:
          'From Computing to Pharmacy, Engineering to Social Sciences - 3,000+ students annually gaining industry experience',
      },
      {
        name: 'twitter:image',
        content: '/engine.webp',
      },
      {
        name: 'keywords',
        content:
          'UI faculties, SIWES departments, University of Ibadan colleges, engineering SIWES, computing industrial training, pharmacy SIWES, law industrial attachment, agriculture training UI',
      },
    ],
  }),
})

import { useState } from 'react'

const ENTITIES = [
  {
    posterImage: '/socialScience.webp',
    faculty: 'Social Science',
    departments: ['Geography', 'Political Science', 'Sociology', 'Psychology'],
  },
  {
    posterImage: '/agric.webp',
    faculty: 'Agriculture',
    departments: [
      'Agricultural Economics',
      'Agricultural Extension & Rural Development',
      'Animal Science',
      'Crop Protection & Environmental Biology',
      'Teaching & Research Farm',
      'Crop and Horticultural Sciences',
      'Soil Resources Management',
    ],
  },
  {
    posterImage: '/arts.webp',
    faculty: 'Arts',
    departments: [
      'Arabic & Islamic studies',
      'Archaelogy & Anthropology',
      'Classics',
      'Communication & Language Arts',
      'English',
      'European Studies',
      'Linguistics & African languages',
      'History',
      'Music',
      'Philosophy',
      'Religious Studies',
      'Theatre Arts',
    ],
  },
  {
    posterImage: '/computing.webp',
    faculty: 'Computing',
    departments: [
      'Computer Science and Artificial Intelligence',
      'Data Science',
      'Information and Communication Technology',
      'Software Engineering',
    ],
  },
  {
    posterImage: '/economics.webp',
    faculty: 'Economics',
    departments: [
      'Accounting',
      'Banking and Finance',
      'Economics',
      'Marketing and Consumer Studies',
    ],
  },
  {
    posterImage: '/education.webp',
    faculty: 'Education ',
    departments: [
      'Adult Education',
      'Guidance & Counselling',
      'Library Archival & Information Studies',
      'Special Education',
      'Arts and Social Sciences Education',
      'Centre For Educational Media Resource Studies',
      'Early Childhood and Educational Foundations',
      'Educational Management',
      'Social Work',
      'Science and Technology Education',
      'Health Education',
      'Human Kinetics',
    ],
  },
  {
    posterImage: '/environment.webp',
    faculty: 'Environmental Design and Management ',
    departments: [
      'Architecture',
      'Estate Management',
      'Quantity Surveying',
      'Urban and Regional Planning',
    ],
  },
  {
    posterImage: '/law.webp',
    faculty: 'Law',
    departments: [
      'Jurisprudence',
      'Commercial and Industrial Law',
      'Public Law',
      'Private and Property Law',
    ],
  },
  {
    posterImage: '/multiStudies.webp',
    faculty: 'Multidisciplinary Studies',
    departments: [
      'Data & Information Science',
      'Mineral, Petroleum, Energy, Economics and Law',
      'Sustainable Studies',
      'Peace, Security and Humanitarian Studies',
      'Bioethics and Medical Humanities',
    ],
  },
  {
    posterImage: '/pharmacy.webp',
    faculty: 'Pharmacy',
    departments: [
      'Clinical Pharmacy and Pharmacy Administration',
      'Pharmaceutical Chemistry',
      'Pharmaceutical Microbiology',
      'Pharmaceutics & Industrial Pharmacy',
      'Pharmacognosy',
      'Pharmacology & Toxicology',
    ],
  },

  {
    posterImage: '/rnr.webp',
    faculty: 'Renewable Natural Resources',
    departments: [
      'Aquaculture and Fisheries Management',
      'Forest Productions and Products',
      'Wildlife and Ecotourism Management',
      'Social and Environmental Forestry',
    ],
  },
  {
    posterImage: '/science.webp',
    faculty: 'Science',
    departments: [
      'Botany',
      'Archaeology & Anthropology',
      'Chemistry',
      'Geography',
      'Geology',
      'Mathematics',
      'Microbiology',
      'Physics',
      'Statistics',
      'Zoology',
    ],
  },
  {
    posterImage: '/engine.webp',
    faculty: 'Technology',
    departments: [
      'Agricultural and Environmental Engineering',
      'Automotive Engineering',
      'Civil Engineering',
      'Electrical and Electronics Engineering',
      'Food Technology',
      'Industrial and Production Engineering',
      'Mechanical Engineering',
      'Petroleum Engineering',
      'Wood Products Engineering',
    ],
  },
]

const FacultyCard = ({
  posterImage,
  faculty,
  departments,
}: {
  posterImage: string
  faculty: string
  departments: string[]
}) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl">
        <div className="relative h-64 overflow-hidden">
          <img
            src={posterImage}
            alt={faculty}
            className="h-full w-full object-cover bg-gray-200 transition-transform duration-500 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="text-xl font-bold text-white mb-2 leading-tight">
              {faculty}
            </h3>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <span>{departments.length} Departments</span>
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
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
            </div>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-linear-to-b from-gray-50 to-white p-6 border-t-2 border-[#000080]/10">
            <p className="text-xs font-semibold text-[#000080] uppercase tracking-wide mb-3">
              Departments Offering SIWES
            </p>
            <ul className="space-y-2">
              {departments.map((dept, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm text-gray-700 transform transition-all duration-300"
                  style={{
                    transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
                  }}
                >
                  <div className="shrink-0 w-5 h-5 rounded-full bg-[#000080]/10 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-[#000080]" />
                  </div>
                  <span className="leading-relaxed">{dept}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hidden md:block absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

function Entities() {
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
          {ENTITIES.map((faculty, index) => (
            <FacultyCard
              key={index}
              posterImage={faculty.posterImage}
              faculty={faculty.faculty}
              departments={faculty.departments}
            />
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <p className="text-4xl font-bold text-[#000080] mb-2">
              {ENTITIES.length}
            </p>
            <p className="text-sm text-gray-600">Faculties</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-[#000080] mb-2">
              {ENTITIES.reduce((acc, f) => acc + f.departments.length, 0)}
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
