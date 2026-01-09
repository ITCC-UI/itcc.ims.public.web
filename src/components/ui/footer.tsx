import React from 'react'
import { Link } from '@tanstack/react-router'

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
    name: 'Facebook',
  },
  {
    link: 'https://github.com/TLTechbender',
    icon: FaYoutube,
    name: 'YouTube',
  },
  {
    link: 'https://github.com/TLTechbender',
    icon: FaRegMessage,
    name: 'Email',
  },
  {
    link: 'https://github.com/TLTechbender',
    icon: FaLinkedin,
    name: 'LinkedIn',
  },
]

const FOOTER_LINKS = {
  quickLinks: [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Process of SIWES', href: '/process' },
    { name: 'Stakeholders', href: '/stakeholders' },
  ],
  resources: [
    { name: 'Faculties & Departments', href: '/entities' },
    { name: 'Student Portal', href: '/ims' },
    { name: 'Development Team', href: '/devs' },
  ],
}

export const Footer = () => {
  const startYear = 2025
  const currentYear = new Date().getFullYear()
  const copyrightYear =
    startYear === currentYear ? `${startYear}` : `${startYear} - ${currentYear}`

  return (
    <footer className="bg-linear-to-b from-gray-900 to-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="space-y-6 lg:col-span-1">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white tracking-tight">
                ITCC UI
              </h3>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Streamlining industrial training coordination and management for
              students, institutions, and industry partners.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-300 hover:text-white transition-colors duration-300 inline-block relative group"
                  >
                    <span className="relative">
                      {link.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#000080] group-hover:w-full transition-all duration-300" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-6">
              Resources
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-300 hover:text-white transition-colors duration-300 inline-block relative group"
                  >
                    <span className="relative">
                      {link.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#000080] group-hover:w-full transition-all duration-300" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-6">
              Connect
            </h4>
            <div className="space-y-4">
              <div className="text-sm text-gray-400 space-y-1">
                <p className="text-white font-medium">ITCC UI</p>
                <p>Ibadan 200132, Oyo</p>
              </div>

              <div className="flex gap-3 pt-2">
                {SOCIALS.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-[#000080] hover:bg-[#000080]/10 transition-all duration-300 group"
                      aria-label={social.name}
                    >
                      <Icon className="text-base group-hover:scale-110 transition-transform duration-300" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-500">
            <p>© {copyrightYear} ITCC UI. All rights reserved.</p>

            {/**There ain't not privacy policy and terms of service page, but would still leave it in here tho */}
            <div className="flex gap-6">
              <a
                href="#"
                className="hover:text-gray-300 transition-colors duration-300"
              >
                Privacy Policy
              </a>

              <a
                href="#"
                className="hover:text-gray-300 transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
