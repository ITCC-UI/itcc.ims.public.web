import { Link } from '@tanstack/react-router'
import React from 'react'

const RotatingLogo = ({ src, alt = 'Logo' }: { src: string; alt: string }) => {
  return (
    <div className="inline-block">
      <picture className="p-7 flex items-center rounded-full bg-gray-100">
        <img
          src={src}
          className="max-h-25 max-w-25 shrink-0 animate-spin-slow"
          alt={alt}
        />
      </picture>

      <style>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  )
}

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-linear-to-b py-24 from-white via-gray-50 to-white flex items-center justify-center px-4">
      <div className="max-w-4xl w-full text-center">
        <div className="mb-8 flex justify-center">
          <RotatingLogo src="ui-logo.png" alt="UI Logo" />
        </div>

        <div className="mb-8">
          <h1 className="text-8xl md:text-9xl font-extrabold text-[#000080] mb-4">
            404
          </h1>
          <div className="border-t-4 border-[#000080] w-24 mx-auto mb-6"></div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
          Page Not Found
        </h2>

        <blockquote className="max-w-xl mx-auto px-4 py-6 bg-gray-50 border-l-4 border-[#000080] rounded-r-lg">
          <p className="text-base text-gray-700 font-medium italic">
            "Error Wey dey go foreign, wey go foreign, Oshey Error Boundary."
          </p>
          <cite className="text-lg text-gray-500 mt-1 block text-right">
            — TLTechbender
          </cite>
        </blockquote>

        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed mt-5">
          Oops! The page you're looking for seems to have wandered off campus.
          It might have been moved, deleted, or perhaps it never existed.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#000080] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 uppercase tracking-wide"
          >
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
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            <span>Go Home</span>
          </Link>

          <Link
            to="/ims/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#000080] border-2 border-[#000080] rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 hover:scale-105 uppercase tracking-wide"
          >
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
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            <span>Student Portal</span>
          </Link>
        </div>

        <div className="bg-gray-100 rounded-2xl p-8 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold text-black mb-4">Quick Links</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <Link
              to="/management"
              className="text-gray-700 hover:text-[#000080] transition-colors duration-200 font-medium"
            >
              Management
            </Link>
            <Link
              to="/process"
              className="text-gray-700 hover:text-[#000080] transition-colors duration-200 font-medium"
            >
              Training Process
            </Link>
            <Link
              to="/stakeholders"
              className="text-gray-700 hover:text-[#000080] transition-colors duration-200 font-medium"
            >
              Stakeholders
            </Link>
            <Link
              to="/entities"
              className="text-gray-700 hover:text-[#000080] transition-colors duration-200 font-medium"
            >
              Faculties/Departments
            </Link>
            <Link
              to="/devs"
              className="text-gray-700 hover:text-[#000080] transition-colors duration-200 font-medium"
            >
              Developers
            </Link>
            <Link
              to="/staff/"
              className="text-gray-700 hover:text-[#000080] transition-colors duration-200 font-medium"
            >
              Staff Portal
            </Link>
          </div>
        </div>

        <div className="mt-12 space-y-4">
          <p className="text-sm italic text-gray-500 border-l-4 border-[#000080] pl-4 inline-block">
            "Lost? Let's get you back on track."
          </p>
        </div>
      </div>
    </div>
  )
}
