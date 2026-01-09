import { Link } from '@tanstack/react-router'
import React, { useState } from 'react'
import { BiChevronDown } from 'react-icons/bi'
import {
  FaFacebook,
  FaLinkedin,
  FaRegMessage,
  FaYoutube,
} from 'react-icons/fa6'

const SOCIALS = [
  {
    link: 'https://github.com/TLTechbender',
    icon: FaFacebook,
    name: 'facebook',
  },
  {
    link: 'https://github.com/TLTechbender',
    icon: FaYoutube,
    name: 'youtube',
  },
  {
    link: 'https://github.com/TLTechbender',
    icon: FaRegMessage,
    name: 'email',
  },
  {
    link: 'https://github.com/TLTechbender',
    icon: FaLinkedin,
    name: 'linkedin',
  },
]

const NAVLINKS = [
  {
    name: 'home',
    href: '/',
  },
  {
    name: 'management',
    href: '/management',
  },
  {
    name: 'training process',
    href: '/process',
  },
  {
    name: 'stakeholders',
    href: '/stakeholders',
  },
  {
    name: 'faculties/departments',
    href: '/entities',
  },
  {
    name: 'devs',
    href: '/devs',
  },
]

const PORTALS = [
  { name: 'student portal', href: '/ims/' },
  { name: 'staff portal', href: '/staff/' },
  { name: 'departments portal', href: '/departments/' },
]

const SocialsDropDown = () => {
  const [isDropDownOpen, setIsDropDownOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsDropDownOpen(!isDropDownOpen)}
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
        className={`absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 ease-in-out z-50
          ${isDropDownOpen ? 'max-h-96 opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
      >
        <ul className="py-2 min-w-[200px]">
          {SOCIALS.map((social) => {
            const Icon = social.icon
            return (
              <li key={social.name}>
                <a
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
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

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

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
                    <Link
                      to={social.link}
                      className="no-underline group"
                      aria-label={social.name}
                    >
                      <Icon className="text-gray-600 text-xl hover:text-[#000080] hover:scale-125 transition-all duration-300" />
                    </Link>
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
                  activeProps={{
                    className: 'text-[#000080] after:w-full ',
                  }}
                  className="capitalize text-sm font-semibold text-gray-700 transition-all duration-300 hover:text-[#000080] hover:scale-105 inline-block relative
                  after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#000080] after:transition-all after:duration-300 hover:after:w-full'
                   "
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="relative shrink-0">
            <div className="w-16 h-16 opacity-0 pointer-events-none" />

            {/* Actual logo absolutely positioned over the spacer */}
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
                  activeProps={{
                    className: 'text-[#000080] after:w-full ',
                  }}
                  className="capitalize text-sm font-semibold text-gray-700 transition-all duration-300 hover:text-[#000080] hover:scale-105 inline-block relative
                  after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#000080] after:transition-all after:duration-300 hover:after:w-full'
                   "
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden lg:flex flex-col items-end gap-1 shrink-0">
          {PORTALS.map((portal) => (
            <Link
              key={portal.name}
              to={portal.href}
              className="uppercase italic text-sm font-bold text-gray-800 hover:text-[#000080] transition-all duration-300 hover:scale-105 inline-block relative
              after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#000080] after:transition-all after:duration-300 hover:after:w-full"
            >
              {portal.name}
            </Link>
          ))}
        </div>

        <AnimatedMenuButton
          isOpen={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
      </div>

      <div
        className={`lg:hidden bg-white border-t border-gray-200 overflow-hidden transition-all duration-300 ease-in-out
          ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="px-6 py-4">
          <ul className="space-y-3">
            {NAVLINKS.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  activeProps={{
                    className: 'text-[#000080] underline underline-offset-4',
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
              <Link
                key={portal.name}
                to={portal.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block uppercase italic text-base font-bold text-gray-800 hover:text-[#000080] transition-all duration-300 py-2"
              >
                {portal.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
