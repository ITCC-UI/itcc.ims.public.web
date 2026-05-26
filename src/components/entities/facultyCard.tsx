import { Faculty } from '@/utils/types'
import { useState } from 'react'

const FACULTY_IMAGES: Record<string, string> = {
  agriculture: '/agric.webp',
  technology: '/engine.webp',
  science: '/science.webp',
  social_science: '/socialScience.webp',
  education: '/education.webp',
  edm: '/environment.webp',
  pharmacy: '/pharmacy.webp',
  rnr: '/rnr.webp',
  basic_medical: '/science.webp',
  clinical_science: '/science.webp',
  public_health: '/science.webp',
}

const getFacultyImage = (faculty: Faculty): string =>
  faculty.banner ?? FACULTY_IMAGES[faculty.id] ?? '/engine.webp'

export const FacultyCard = ({ faculty }: { faculty: Faculty }) => {
  const [isOpen, setIsOpen] = useState(false)
  const image = getFacultyImage(faculty)

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onClick={(e) => {
        e.stopPropagation()
        setIsOpen((prev) => !prev)
      }}
    >
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl">
        <div className="relative h-64 overflow-hidden">
          <img
            src={image}
            alt={faculty.name}
            className="h-full w-full object-cover bg-gray-200 transition-transform duration-500 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="text-xl font-bold text-white mb-2 leading-tight">
              {faculty.name}
            </h3>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <span>{faculty.departments.length} Departments</span>
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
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
              {faculty.departments.map((dept, index) => (
                <li
                  key={dept.id}
                  className="flex items-start gap-3 text-sm text-gray-700 transform transition-all duration-300"
                  style={{
                    transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
                  }}
                >
                  <div className="shrink-0 w-5 h-5 rounded-full bg-[#000080]/10 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-[#000080]" />
                  </div>
                  <span className="leading-relaxed">{dept.name}</span>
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
