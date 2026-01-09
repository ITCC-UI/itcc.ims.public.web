import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/devs')({
  component: Devs,
  head: () => ({
    meta: [
      {
        title: 'Our Tech Team - Student Developers | ITCC UI',
      },
      {
        name: 'description',
        content:
          "Meet the brilliant UI student developers behind ITCC's digital transformation. Built by students, for students - driving innovation in industrial training management.",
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
      {
        property: 'og:image',
        content: '/opadare.jpg',
      },
      {
        property: 'og:url',
        content: 'https://itcc.ui.edu.ng/team',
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
        content: 'ITCC UI Tech Team - Student Innovators',
      },
      {
        name: 'twitter:description',
        content:
          '100% student-driven development team making SIWES seamless for thousands of UI students',
      },
      {
        name: 'twitter:image',
        content: '/opadare.jpg',
      },
      {
        name: 'keywords',
        content:
          'UI students, student developers, ITCC team, tech innovation, University of Ibadan developers, student projects Nigeria',
      },
    ],
  }),
})

import { useState } from 'react'

const TEAM = [
  {
    fullname: 'Adeoti Adetayo Warith',
    image: '/warith.webp',
    department: 'Computer Science',
    role: 'Backend Engineer',
    responsibilities: [
      'Designed and implemented scalable server-side applications.',
      'Optimized databases and developed robust APIs.',
      'Oversaw system architecture, ensuring security and efficiency.',
      'Developed internal tools that streamlined team workflows.',
    ],
    socials: {
      github: 'https://github.com/SpecialDude',
      linkedin: 'https://www.linkedin.com/in/warithadetayoawa/',
      twitter: 'https://twitter.com/username',
      email: 'adeoti@example.com',
    },
  },
  {
    fullname: 'Suarau Uthman Ololade',
    image: '/ololade.png',
    department: 'Industrial and Production Engineering',
    role: 'Design Lead',
    responsibilities: [
      'Led the initial design of the student portal, shaping its core structure.',
      'Developed an enhanced design system, establishing key design principles and a consistent design language.',
      'Conducted UX research to elevate user experience across the platform.',
    ],
    socials: {
      github: 'https://github.com/09011399255',
      linkedin: 'https://linkedin.com/in/jane',
      twitter: 'https://x.com/tltechbender',
      email: 'jane@example.com',
    },
  },
  {
    fullname: 'Bolarinwa Paul Ayomide',
    image: '/bolarinwa.webp',
    department: 'Electrical and Electronic Engineering',
    role: 'Frontend Engineer',
    responsibilities: [
      'Led the development of the second version of the student portal while contributing to its design.',
      'Collaborated across backend and design teams to ensure smooth project integration.',
      'Contributed to the creation and refinement of internal tools.',
    ],
    socials: {
      github: 'https://github.com/TLTechbender',
      linkedin: 'https://www.linkedin.com/in/paul-bolarinwa-4357aa26a/',
      twitter: 'https://x.com/tltechbender',
      email: 'myjoyhasarrived2004@gmail.com',
    },
  },
  {
    fullname: 'Timothy Adeleke',
    image: '/timadey.jpeg',
    department: 'Computer Science',
    role: 'Backend Engineer',
    responsibilities: [
      'Played a key role in shaping the current system architecture.',
      'Part of the founding team, instrumental in taking the project to its present stage.',
      'Contributed across frontend, backend, and design teams, ensuring cohesive development progress.',
    ],
    socials: {
      github: 'https://github.com/Timadey',
      linkedin: 'https://linkedin.com/in/jane',
      behance: 'https://behance.net/jane',
      email: 'jane@example.com',
    },
  },
  {
    fullname: 'Mr Fraudwin',
    image: '/fraudwin.jpeg',
    department: 'Computer Science',
    role: 'Frontend Engineer',
    responsibilities: [
      'Developed the first version of the student portal, laying the foundation for all subsequent development.',
      'Established the initial frontend architecture and best practices.',
      'Created code and structures that enabled seamless work for later frontend enhancements.',
    ],
    socials: {
      github: 'https://github.com/aeorck1',
      linkedin: 'https://linkedin.com/in/jane',
      behance: 'https://behance.net/jane',
      email: 'jane@example.com',
    },
  },
]

type TeamMember = {
  fullname: string
  image: string
  department: string
  role: string
  responsibilities: string[]
  socials: {
    github?: string
    linkedin?: string
    twitter?: string
    instagram?: string
    behance?: string
    email?: string
    dribbble?: string
  }
}

const SocialIcons = {
  github: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  linkedin: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  ),
  twitter: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  instagram: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  behance: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
    </svg>
  ),
  dribbble: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.628 0-12 5.373-12 12s5.372 12 12 12 12-5.373 12-12-5.372-12-12-12zm9.885 11.441c-2.575-.422-4.943-.445-7.103-.073-.244-.563-.497-1.125-.767-1.68 2.31-1 4.165-2.358 5.548-4.082 1.35 1.594 2.197 3.619 2.322 5.835zm-3.842-7.282c-1.205 1.554-2.868 2.783-4.986 3.68-1.016-1.861-2.178-3.676-3.488-5.438.779-.197 1.591-.314 2.431-.314 2.275 0 4.368.779 6.043 2.072zm-10.516-.993c1.331 1.742 2.511 3.538 3.537 5.381-2.43.715-5.331 1.082-8.684 1.105.692-2.835 2.601-5.193 5.147-6.486zm-5.44 8.834l.013-.256c3.849-.005 7.169-.448 9.95-1.322.233.475.456.952.67 1.432-3.38 1.057-6.165 3.222-8.337 6.48-1.432-1.719-2.296-3.927-2.296-6.334zm3.829 7.81c1.969-3.088 4.482-5.098 7.598-6.027.928 2.42 1.609 4.91 2.043 7.46-3.349 1.291-7.18.561-9.641-1.433zm11.586.43c-.438-2.353-1.08-4.653-1.92-6.897 1.876-.265 3.94-.196 6.199.196-.437 2.786-2.028 5.192-4.279 6.701z" />
    </svg>
  ),
  email: (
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
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  ),
}

const TeamMemberCard = ({
  fullname,
  image,
  department,
  role,
  responsibilities,
  socials,
}: TeamMember) => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
      <div className="relative">
        <div className="aspect-4/5 overflow-hidden bg-linear-to-br from-gray-100 to-gray-200">
          <img
            src={image}
            alt={fullname}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-4 left-4 bg-[#000080] text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
          {role}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-black mb-1 leading-tight">
          {fullname}
        </h3>
        <p className="text-sm text-gray-500 mb-4">{department}</p>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full text-left text-sm font-medium text-[#000080] mb-3 hover:text-blue-700 transition-colors"
        >
          <span>Key Responsibilities</span>
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${
              isExpanded ? 'rotate-180' : ''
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
            isExpanded ? 'max-h-96 opacity-100 mb-4' : 'max-h-0 opacity-0'
          }`}
        >
          <ul className="space-y-2 text-sm text-gray-600">
            {responsibilities.map((resp, index) => (
              <li
                key={index}
                className="flex items-start gap-2"
                style={{
                  transitionDelay: isExpanded ? `${index * 50}ms` : '0ms',
                }}
              >
                <span className="text-[#000080] mt-1">•</span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
          {socials.github && (
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#000080] transition-colors"
              aria-label="GitHub"
            >
              {SocialIcons.github}
            </a>
          )}
          {socials.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#000080] transition-colors"
              aria-label="LinkedIn"
            >
              {SocialIcons.linkedin}
            </a>
          )}
          {socials.twitter && (
            <a
              href={socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#000080] transition-colors"
              aria-label="Twitter/X"
            >
              {SocialIcons.twitter}
            </a>
          )}
          {socials.instagram && (
            <a
              href={socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#000080] transition-colors"
              aria-label="Instagram"
            >
              {SocialIcons.instagram}
            </a>
          )}
          {socials.behance && (
            <a
              href={socials.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#000080] transition-colors"
              aria-label="Behance"
            >
              {SocialIcons.behance}
            </a>
          )}
          {socials.dribbble && (
            <a
              href={socials.dribbble}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#000080] transition-colors"
              aria-label="Dribbble"
            >
              {SocialIcons.dribbble}
            </a>
          )}
          {socials.email && (
            <a
              href={`mailto:${socials.email}`}
              className="text-gray-600 hover:text-[#000080] transition-colors"
              aria-label="Email"
            >
              {SocialIcons.email}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

function Devs() {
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
                      <span className="text-xl text-amber-600"> ⚡</span>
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

            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
              <div className="absolute top-0 left-0 w-20 h-20 bg-amber-200/30 rounded-full blur-xl" />
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-blue-200/30 rounded-full blur-xl" />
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
                {TEAM.length}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-6 md:gap-8">
          {TEAM.map((member, index) => (
            <TeamMemberCard key={index} {...member} />
          ))}
        </div>
      </div>
    </section>
  )
}
