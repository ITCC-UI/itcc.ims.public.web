import { useState } from 'react'

import { TeamModal } from './teamModal'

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

interface TeamCardProps {
  member: TeamMember
}

export const TeamCard = ({ member }: TeamCardProps) => {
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
