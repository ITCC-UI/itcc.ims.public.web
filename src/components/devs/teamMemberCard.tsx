import { useState } from 'react'
import type { Contributor } from '@/utils/types'

const SocialIcons = {
  GitHub: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  LinkedIn: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  ),
  Twitter: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  Email: (
    <svg
      className="w-4 h-4"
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
  Phone: (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  ),

  Website: (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
      />
    </svg>
  ),
}

const socialHref = (key: string, value: string) => {
  if (key === 'Email') return `mailto:${value}`
  if (key === 'Phone') return `tel:${value}`
  return value
}

export const TeamMemberCard = ({
  contributor,
}: {
  contributor: Contributor
}) => {
  const [expandedContribution, setExpandedContribution] = useState(false)
  const [expandedComment, setExpandedComment] = useState(false)
  const {
    name,
    portrait,
    roles,
    contribution,
    personal_comment,
    department,
    social_contacts,
  } = contributor

  const socials = Object.entries(social_contacts).filter(([, v]) =>
    Boolean(v),
  ) as [string, string][]

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col">
      {/* Portrait — 3/4 aspect, roles overlaid at bottom */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img
          src={portrait}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
          {roles.map((role) => (
            <span
              key={role}
              className="bg-[#000080] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full leading-none"
            >
              {role}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex flex-col gap-1.5 justify-start">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">
            {name}
          </h3>

          <p className="text-xs font-semibold text-[#000080] mt-0.5">
            {department}
          </p>
        </div>

        {personal_comment && (
          <div className="bg-[#000080]/5 rounded-xl px-4 py-3">
            {/* Big decorative quote mark */}
            <span className="text-3xl leading-none text-[#000080]/20 font-serif select-none">
              "
            </span>
            <p
              className={`text-sm text-gray-600 leading-relaxed whitespace-pre-wrap -mt-2 ${expandedComment ? '' : 'line-clamp-2'}`}
            >
              {personal_comment}
            </p>
            {personal_comment.length > 100 && (
              <button
                onClick={() => setExpandedComment(!expandedComment)}
                className="mt-1 text-xs font-semibold text-[#000080] hover:underline"
              >
                {expandedComment ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>
        )}

        <div>
          <p className="text-xs font-bold text-black uppercase tracking-widest mb-1.5">
            Contribution
          </p>
          <p
            className={`text-sm text-gray-900 leading-relaxed whitespace-pre-wrap ${expandedContribution ? '' : 'line-clamp-3'}`}
          >
            {contribution}
          </p>
          {contribution.length > 150 && (
            <button
              onClick={() => setExpandedContribution(!expandedContribution)}
              className="mt-1 text-xs font-semibold text-[#000080] hover:underline"
            >
              {expandedContribution ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>

        {socials.length > 0 && (
          <div className="flex items-center gap-3 pt-3 mt-auto border-t border-gray-100">
            {socials.map(([key, value]) => (
              <a
                key={key}
                href={socialHref(key, value)}
                target={
                  key !== 'Email' && key !== 'Phone' ? '_blank' : undefined
                }
                rel="noopener noreferrer"
                aria-label={key}
                className="text-black hover:text-[#000080] transition-colors"
              >
                {SocialIcons[key as keyof typeof SocialIcons] ??
                  SocialIcons.Website}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
