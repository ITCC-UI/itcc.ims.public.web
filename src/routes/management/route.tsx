import { createFileRoute } from '@tanstack/react-router'
import { env } from 'env'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/management')({
  component: Management,
  head: () => ({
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
        property: 'og:title',
        content: 'ITCC Management Team - Leadership in Industrial Training',
      },
      {
        property: 'og:description',
        content:
          'Experienced team coordinating industrial training for UI students. Dr. A.O. Ojelabi leads our directors and coordinators managing SIWES across Engineering, Sciences, and Agriculture departments.',
      },
      {
        property: 'og:image',
        content: '/itccOffice.png',
      },
      {
        property: 'og:url',
        content: `${env.PUBLIC_SITE_URL}/management`,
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
        content: 'ITCC Management Team - University of Ibadan',
      },
      {
        name: 'twitter:description',
        content:
          'Meet the leadership coordinating industrial training programs for UI students. Experienced team managing SIWES across 30+ departments.',
      },
      {
        name: 'twitter:image',
        content: '/itccOffice.png',
      },
      {
        name: 'keywords',
        content:
          'ITCC management, University of Ibadan SIWES, Dr. A.O. Ojelabi, ITCC director, industrial coordinators, SIWES coordination, UI industrial training, J.O. Oyedokun, K.O. Fasola, T.A. Olaoye, O.B. Opadare, ITCC staff',
      },
    ],
  }),
})

type TeamMember = {
  id: number
  name: string
  title: string
  qualifications: string
  phone: string
  email: string
  image: string
  bio: string[]
  departments: string[]
  responsibilities: string[]
}

const TEAMMEMBERS = [
  {
    id: 1,
    name: 'J. O. Oyedokun',
    title: 'Chief Industrial Coordinator',
    qualifications: 'B.Sc., M.Sc. (Ibadan); MNSE, MITD',
    phone: '+234-8033830834',
    email: 'olukayode.joseph@yahoo.com',
    image: '/oyedokun.jpg',

    bio: [
      'J. O. Oyedokun graduated with a degree in Civil Engineering from the University of Ibadan in 1991.',
      'After several years of experience as a private practicing engineer, he joined the Industrial Training Coordinating Centre in 1998 as an Industrial Coordinator.',
      'He is a member of the Nigerian Society of Engineers and the Nigerian Institute for Training & Development (NITAD).',
      'He rose through the ranks to become Chief Industrial Coordinator in 2014.',
    ],

    departments: [
      'Civil Engineering',
      'Food Technology',
      'Botany',
      'Microbiology',
      'Geology',
      'Geography',
      'Wildlife & Ecotourism Management',
      'Physiotherapy',
    ],

    responsibilities: [
      'Handling of NUC matters assigned by the Director',
      'Planning for job sourcing by Coordinators',
      'Supervision of students on industrial training',
      'Coordination of supervision reports',
      'Pre-placement orientation for SIWES students',
      'Assessment of SIWES components',
      'Issuance of SIWES documents',
      'Other duties as assigned by the Director',
    ],
  },
  {
    id: 2,
    name: 'Dr. A. O. Ojelabi',
    title: 'Director, Industrial Training Coordinating Centre',
    qualifications: 'B.Sc., M.Sc. (Ibadan), Ph.D. (Sunderland); MNIM',
    phone: '+234-8023523767',
    email: 'ao.ojelabi@mail.ui.edu.ng, roccaolabi@yahoo.com',
    image: '/director.jpg',

    bio: [
      'Dr. Adedokun Oluwafemi Ojelabi holds a B.Sc. and M.Sc. in Statistics/Medical Statistics from the University of Ibadan and a Ph.D. in Public Health from the University of Sunderland, United Kingdom.',
      'He began his career at the University of Ibadan in December 1988 as a Planning Officer and later served as Acting Director of Academic Planning in 2008 before becoming the substantive Director in 2010.',
      'After completing further studies, he returned to the University in February 2019 and was appointed Director of the Industrial Training Coordinating Centre (ITCC) with effect from 1st April, 2019.',
      'Dr. Ojelabi is an experienced administrator and has served on several statutory and ad-hoc committees of the University.',
    ],

    departments: [],

    responsibilities: [
      'Overall coordination and administration of SIWES activities in the University',
      'Assisting the Vice Chancellor in the coordination of SIWES programmes',
      'Liaising with NUC, ITF, and other regulatory bodies on SIWES matters',
      'Ensuring compliance with SIWES regulations and standards',
      'Serving as Chief Placement Officer for SIWES',
      'Supervision of students on industrial attachment and signing of log-books',
      'Preparation and submission of annual SIWES reports to ITF',
      "Preparation of students' final industrial training results",
      'Allocation of human and material resources for effective programme delivery',
      'Other duties as may be directed by the Vice Chancellor',
    ],
  },

  {
    id: 3,
    name: 'T. A. Olaoye',
    title: 'Assistant Chief Industrial Coordinator',
    qualifications: 'B.Sc. (Lagos), M.Sc. (Ibadan), PGDE; MNSE, MITD, TRCN',
    phone: '+234-8033812362',
    email: 'cbttedu@yahoo.com',
    image: '/olaoye.jpg',

    bio: [
      'Tajudeen Atanda Olaoye obtained his first degree from the University of Lagos and a Master of Science degree in Industrial and Production Engineering from the University of Ibadan.',
      'He also holds a Postgraduate Diploma in Education from Usmanu Danfodiyo University, Sokoto.',
      'He has industrial experience from reputable organizations before joining the services of the University of Ibadan.',
      'He is a member of the Nigerian Society of Engineers, Associate Member of the Nigerian Institute for Training and Development (NITAD), and a registered member of the Teachers Registration Council of Nigeria (TRCN).',
    ],

    departments: [
      'Mechanical Engineering',
      'Petroleum Engineering',
      'Biochemistry',
      'Chemistry',
      'Human Nutrition',
      'LARIS',
      'Mathematics',
      'Forest Production and Products',
      'Social and Environmental Forestry',
    ],

    responsibilities: [
      'Coordination of SWEP activities',
      'Maintaining cordial relationships with employers',
      'Ensuring availability of industrial training documents',
      'Sourcing suitable industrial training placements for SIWES students',
      'Supervision of students on industrial attachment',
      'Assessment of SIWES components',
      'Pre-placement orientation for prospective SIWES participants',
      'Issuance of SIWES documents',
      'Other duties as may be directed by the Director',
    ],
  },

  {
    id: 4,
    name: 'O. B. Opadare',
    title: 'Principal Industrial Coordinator',
    qualifications: 'B.Sc., MEM (Ibadan); MCEIA',
    phone: '+234-8030476282',
    email: 'seunopadare@yahoo.com',
    image: '/opadare.jpg',

    bio: [
      'O. B. Opadare graduated with a Bachelor of Science degree in Industrial and Production Engineering from the University of Ibadan in 2004.',
      'He obtained a Master of Engineering Management in Logistics and Supply Chain Management from the University of Ibadan in 2016.',
      'He has varied experience in Information Technology and joined the Industrial Training Coordinating Centre in August 2007 as an Industrial Coordinator II.',
      'He was promoted to the position of Principal Industrial Coordinator in 2017.',
    ],

    departments: [
      'Industrial & Production Engineering',
      'Electrical / Electronic Engineering',
      'Physics',
      'Statistics',
      'Zoology',
      'Fisheries and Aquaculture Management',
    ],

    responsibilities: [
      "Handling of deferred students' issues",
      'Coordination of SIWES orientation seminars',
      'Coordination of industrial training seminars',
      'Review of job specification formats',
      'Handling ITF matters assigned by the Director',
      'Preparation of master lists for NUC and ITF',
      'Preparation of placement lists for departments and regulatory bodies',
      'Sourcing of industrial training placements',
      'Supervision of students on industrial attachment',
      'Assessment of SIWES components',
      'Issuance of SIWES documents',
      'Other duties as may be directed by the Director',
    ],
  },

  {
    id: 5,
    name: 'K. O. Fasola',
    title: 'Chief Industrial Coordinator',
    qualifications: 'B.Sc. (Ife); M.Sc. (Ibadan); MNSE, MNIM, MITD',
    phone: '+234-8033779852, +234-8073296504',
    email: 'ko.fasola@mail.ui.edu.ng',
    image: '/cic.jpg',

    bio: [
      'K. O. Fasola graduated with a B.Sc. degree in Agricultural Engineering from the University of Ife (now Obafemi Awolowo University) in 1986.',
      'He served the Oyo State Government for several years as an Education Instructor under the Oyo State Teaching Service Commission.',
      'He worked as Maintenance Manager and Petrol Station Manager at U.I. Ventures Limited, University of Ibadan, before joining the Industrial Training Coordinating Centre in 2001 as a Senior Industrial Coordinator.',
      'In 2004, he won the John D. and Catherine T. MacArthur Foundation Grant, which took him to institutions in Ontario, Canada, including the University of Waterloo, the University of Toronto, and the University of Guelph.',
      'He is a member of the Nigerian Society of Engineers, a corporate member of the Nigerian Institute of Management (Chartered), and an associate member of the Nigerian Institute for Training & Development (NITAD).',
      'He was promoted to Principal Industrial Coordinator in 2005, Assistant Chief Industrial Coordinator in 2010, and Chief Industrial Coordinator in 2014.',
    ],

    departments: [
      'Agricultural and Environmental Engineering',
      'Animal Science',
      'Agricultural Economics',
      'Crop Protection & Environmental Biology',
      'Agronomy',
      'Agricultural Extension',
      'Computer Science',
      'Nursing',
      'Pharmacy',
      'Wood Products Engineering',
    ],

    responsibilities: [
      'Coordination of industrial training for all three tiers of the Department of Agricultural and Environmental Engineering',
      "Preparation of the Centre's activities calendar",
      'Oversight of coordinators and administrative staff',
      "Preparation of the Centre's annual budgets",
      'Preparation of itineraries for Coordinators',
      'Sourcing suitable industrial training placements for SIWES students',
      'Supervision of students on industrial training programmes',
      'Assessment of SIWES components',
      'Pre-placement orientation for potential SIWES participants',
      'Issuance of SIWES documents',
      "Collection, collation, and transfer of students' work reports to departments",
      'Other duties as directed by the Director',
    ],
  },
]

const TeamModal = ({
  member,
  onClose,
}: {
  member: TeamMember
  onClose: () => void
}) => {
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose()
    }, 300) // Match this with transition duration
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 transition-opacity duration-300 ${
        isClosing ? 'opacity-0' : 'opacity-100'
      }`}
      onClick={handleClose}
    >
      <div
        className={`max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-xl bg-white transition-all duration-300 ${
          isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header */}
        <div className="flex items-start justify-between border-b border-gray-200 p-6">
          <div>
            <h3 className="text-xl font-bold text-black">{member.name}</h3>
            <p className="text-sm text-gray-600">{member.qualifications}</p>
          </div>

          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-black"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="max-h-[calc(90vh-100px)] overflow-y-auto p-6">
          {/* Contact */}
          <div className="space-y-1 text-sm text-gray-700">
            <p>
              <strong>Phone:</strong> {member.phone}
            </p>
            <p>
              <strong>Email:</strong> {member.email}
            </p>
          </div>

          {/* Bio */}
          <div className="mt-6 space-y-3 text-sm text-gray-700">
            {member.bio.map((paragraph: string, i: number) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Departments - Only show if there are departments */}
          {member.departments.length > 0 && (
            <div className="mt-6">
              <h4 className="mb-2 font-semibold text-black">
                Departments Coordinated
              </h4>
              <ul className="list-disc pl-5 text-sm text-gray-700">
                {member.departments.map((dept: string, i: number) => (
                  <li key={i}>{dept}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Responsibilities - Only show if there are responsibilities */}
          {member.responsibilities.length > 0 && (
            <div className="mt-6">
              <h4 className="mb-2 font-semibold text-black">
                Responsibilities
              </h4>
              <ul className="list-disc pl-5 text-sm text-gray-700">
                {member.responsibilities.map((task: string, i: number) => (
                  <li key={i}>{task}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const TeamCard = ({ member }: { member: TeamMember }) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="rounded-xl bg-white p-6 text-center shadow-sm">
        <img
          src={member.image}
          alt={member.name}
          className="mx-auto mb-4 h-32 w-32 rounded-full object-cover"
        />

        <h3 className="text-lg font-semibold text-black">{member.name}</h3>

        <p className="text-sm text-gray-600">{member.title}</p>

        <button
          onClick={() => setOpen(true)}
          className="mt-4 text-sm font-medium text-[#000080] hover:underline"
        >
          View Profile
        </button>
      </div>

      {open && <TeamModal member={member} onClose={() => setOpen(false)} />}
    </>
  )
}

function Management() {
  return (
    <div>
      <section id="hero">
        <div className="relative h-[70vh] min-h-[420px] w-full">
          <img
            src='/itccOffice.png'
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
