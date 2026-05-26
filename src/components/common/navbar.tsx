import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { BiChevronDown } from 'react-icons/bi'
import {
  FaFacebook,
  FaLinkedin,
  FaRegMessage,
  FaYoutube,
  FaGithub,
  FaXTwitter,
  FaInstagram,
} from 'react-icons/fa6'
import { env } from '../../../env'

const WILDCARD_ROUTE = '/*'

const SOCIALS = [
  env.SOCIAL_FACEBOOK && {
    link: env.SOCIAL_FACEBOOK,
    icon: FaFacebook,
    name: 'facebook',
  },
  env.SOCIAL_TWITTER && {
    link: env.SOCIAL_TWITTER,
    icon: FaXTwitter,
    name: 'twitter',
  },
  env.SOCIAL_INSTAGRAM && {
    link: env.SOCIAL_INSTAGRAM,
    icon: FaInstagram,
    name: 'instagram',
  },
  env.SOCIAL_YOUTUBE && {
    link: env.SOCIAL_YOUTUBE,
    icon: FaYoutube,
    name: 'youtube',
  },
  env.SOCIAL_LINKEDIN && {
    link: env.SOCIAL_LINKEDIN,
    icon: FaLinkedin,
    name: 'linkedin',
  },
  env.SOCIAL_GITHUB && {
    link: env.SOCIAL_GITHUB,
    icon: FaGithub,
    name: 'github',
  },
  env.SOCIAL_EMAIL && {
    link: env.SOCIAL_EMAIL,
    icon: FaRegMessage,
    name: 'email',
  },
].filter(Boolean) as { link: string; icon: typeof FaFacebook; name: string }[]

const NAVLINKS = [
  { name: 'home', href: '/' },
  { name: 'management', href: '/management' },
  { name: 'training process', href: '/process' },
  { name: 'stakeholders', href: '/stakeholders' },
  { name: 'faculties/departments', href: '/entities' },
  { name: 'devs', href: '/devs' },
]

const PORTALS = [
  { name: 'student portal', href: env.STUDENT_PORTAL_URL },
  { name: 'staff portal', href: env.STAFF_PORTAL_URL },
  { name: 'departments portal', href: env.DEPARTMENT_PORTAL_URL },
]

const safeHref = (href: string | undefined): string =>
  href?.trim() ? href : WILDCARD_ROUTE

const SocialsDropDown = () => {
  const [isDropDownOpen, setIsDropDownOpen] = useState(false)

  return (
    <>
      {isDropDownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsDropDownOpen(false)}
        />
      )}

      <div className="relative z-50">
        <button
          onClick={() => setIsDropDownOpen((prev) => !prev)}
          className="flex items-center gap-1 cursor-pointer group"
        >
          <h3 className="uppercase italic text-xl font-bold underline underline-offset-2 group-hover:text-[#000080] transition-all duration-300">
            socials
          </h3>
          <BiChevronDown
            className={`text-gray-600 text-xl transition-all duration-300 group-hover:text-[#000080]
              ${isDropDownOpen ? 'rotate-180' : ''}`}
          />
        </button>

        <div
          className={`absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 ease-in-out
            ${isDropDownOpen ? 'max-h-96 opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
        >
          <ul className="py-2 min-w-[200px]">
            {SOCIALS.map((social) => {
              const Icon = social.icon
              return (
                <li key={social.name}>
                  <a
                    href={safeHref(social.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsDropDownOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 italic hover:bg-gray-100 text-gray-700 hover:text-[#000080] transition-all duration-200 group"
                  >
                    <Icon className="text-lg group-hover:scale-110 transition-transform duration-200" />
                    <span className="capitalize">{social.name}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </>
  )
}

const PortalsDropDown = () => {
  const [isDropDownOpen, setIsDropDownOpen] = useState(false)

  return (
    <>
      {/* Backdrop */}
      {isDropDownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsDropDownOpen(false)}
        />
      )}

      <div className="relative z-50">
        <button
          onClick={() => setIsDropDownOpen((prev) => !prev)}
          className="flex items-center gap-1 cursor-pointer group"
        >
          <h3 className="uppercase italic text-xl font-bold underline underline-offset-2 group-hover:text-[#000080] transition-all duration-300">
            Portals
          </h3>
          <BiChevronDown
            className={`text-gray-600 text-xl transition-all duration-300 group-hover:text-[#000080]
              ${isDropDownOpen ? 'rotate-180' : ''}`}
          />
        </button>

        <div
          className={`absolute top-full -left-24 px-2 py-3 mt-2 bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 ease-in-out
            ${isDropDownOpen ? 'max-h-96 opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
        >
          <ul className="py-2 min-w-50">
            {PORTALS.map((portal) => (
              <li key={portal.name}>
                <a
                  href={safeHref(portal.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsDropDownOpen(false)}
                  className="uppercase p-2 italic text-sm font-bold text-gray-800 hover:text-[#000080] transition-all duration-300 hover:scale-105 inline-block relative
                    after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#000080] after:transition-all after:duration-300 hover:after:w-full"
                >
                  <span className="capitalize">{portal.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

const AnimatedMenuButton = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean
  onClick: () => void
}) => {
  return (
    <button
      onClick={onClick}
      className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 text-gray-700 hover:text-[#000080] transition-colors duration-300"
      aria-label="Toggle menu"
    >
      <span
        className={`w-7 h-0.5 bg-current transition-all duration-300 ease-in-out
          ${isOpen ? 'rotate-45 translate-y-2' : 'rotate-0 translate-y-0'}`}
      />
      <span
        className={`w-7 h-0.5 bg-current transition-all duration-300 ease-in-out
          ${isOpen ? 'opacity-0' : 'opacity-100'}`}
      />
      <span
        className={`w-7 h-0.5 bg-current transition-all duration-300 ease-in-out
          ${isOpen ? '-rotate-45 -translate-y-2' : 'rotate-0 translate-y-0'}`}
      />
    </button>
  )
}

export const Navbar = () => {
  const midpoint = Math.ceil(NAVLINKS.length / 2)
  const leftLinks = NAVLINKS.slice(0, midpoint)
  const rightLinks = NAVLINKS.slice(midpoint)

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', isMobileMenuOpen)

   
    return () => document.body.classList.remove('overflow-hidden')
  }, [isMobileMenuOpen])

  return (
    <nav className="bg-gray-100 shadow-xs fixed w-full top-0 left-0 right-0 z-50">
      <div className="relative flex items-center justify-between px-6 py-4">
        <div className="shrink-0 z-20">
          <ul className="flex items-center gap-1.5">
            <div className="lg:hidden">
              <SocialsDropDown />
            </div>
            <div className="hidden lg:flex gap-4">
              {SOCIALS.map((social) => {
                const Icon = social.icon
                return (
                  <li key={social.name}>
                    <a
                      href={safeHref(social.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="no-underline group"
                    >
                      <Icon className="text-gray-600 text-xl hover:text-[#000080] hover:scale-125 transition-all duration-300" />
                    </a>
                  </li>
                )
              })}
            </div>
          </ul>
        </div>

        <div className="lg:hidden absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <Link to="/" className="block">
            <div className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md p-1.5 hover:scale-110 transition-transform duration-300">
              <img
                src="/itcc.png"
                className="w-full h-full object-contain"
                alt="ITCC UI Logo"
              />
            </div>
          </Link>
        </div>

        <div className="hidden lg:flex items-center justify-center flex-1 gap-8">
          <ul className="flex items-center gap-6 justify-end flex-1">
            {leftLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  activeProps={{ className: 'text-[#000080]! after:w-full' }}
                  className="capitalize text-sm font-semibold text-gray-700 transition-all duration-300 hover:text-[#000080] hover:scale-105 inline-block relative
                    after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#000080] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="relative shrink-0">
            <div className="w-16 h-16 opacity-0 pointer-events-none" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-16 h-16 flex items-center justify-center hover:scale-110 transition-transform duration-300 bg-white rounded-full shadow-md p-2">
                <img
                  src="/itcc.png"
                  className="w-full h-full object-contain"
                  alt="ITCC UI Logo"
                />
              </div>
            </div>
          </div>

          <ul className="flex items-center gap-6 justify-start flex-1">
            {rightLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  activeProps={{ className: 'text-[#000080]! after:w-full' }}
                  className="capitalize text-sm font-semibold text-gray-700 transition-all duration-300 hover:text-[#000080] hover:scale-105 inline-block relative
                    after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#000080] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden lg:flex flex-col items-end gap-1 shrink-0">
          <PortalsDropDown />
        </div>

        <AnimatedMenuButton
          isOpen={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        />
      </div>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div
        className={`lg:hidden bg-white border-t border-gray-200 overflow-hidden transition-all duration-300 ease-in-out relative z-50
          ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="px-6 py-4">
          <ul className="space-y-3">
            {NAVLINKS.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  activeProps={{
                    className: 'text-[#000080]! underline underline-offset-4',
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block capitalize text-base font-semibold transition-all duration-200 py-2 hover:translate-x-2 text-gray-700 hover:text-[#000080]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <hr className="my-4 border-gray-300" />

          <div className="space-y-3">
            {PORTALS.map((portal) => (
              <a
                key={portal.name}
                href={safeHref(portal.href)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block uppercase italic text-base font-bold text-gray-800 hover:text-[#000080] transition-all duration-300 py-2"
              >
                {portal.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
