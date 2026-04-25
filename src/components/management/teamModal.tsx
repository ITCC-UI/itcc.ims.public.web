import { useState, useEffect } from 'react'
import type { TeamMember } from '../../utils/types/management'

interface TeamModalProps {
  member: TeamMember
  onClose: () => void
}

export const TeamModal = ({ member, onClose }: TeamModalProps) => {
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose()
    }, 300)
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

        <div className="max-h-[calc(90vh-100px)] overflow-y-auto p-6">
          <div className="space-y-1 text-sm text-gray-700">
            <p>
              <strong>Phone:</strong> {member.phone}
            </p>
            <p>
              <strong>Email:</strong> {member.email}
            </p>
          </div>

          <div className="mt-6 space-y-3 text-sm text-gray-700">
            {member.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {member.departments.length > 0 && (
            <div className="mt-6">
              <h4 className="mb-2 font-semibold text-black">
                Departments Coordinated
              </h4>
              <ul className="list-disc pl-5 text-sm text-gray-700">
                {member.departments.map((dept, i) => (
                  <li key={i}>{dept}</li>
                ))}
              </ul>
            </div>
          )}

          {member.responsibilities.length > 0 && (
            <div className="mt-6">
              <h4 className="mb-2 font-semibold text-black">
                Responsibilities
              </h4>
              <ul className="list-disc pl-5 text-sm text-gray-700">
                {member.responsibilities.map((task, i) => (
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
