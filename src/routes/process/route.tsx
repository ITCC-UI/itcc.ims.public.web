import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/process')({
  component: Process,
  head: () => ({
    meta: [
      {
        title:
          'SIWES Process & Training Guide - ITCC UI | University of Ibadan',
      },
      {
        name: 'description',
        content:
          'Complete guide to SIWES and SWEP industrial training process at University of Ibadan. Learn about registration, placement, required documents, assessment breakdown (Work Report 20%, Presentation 30%, Evaluation 25%), and training modules (8, 12, 24 weeks).',
      },
      {
        property: 'og:title',
        content: 'SIWES Training Process - Complete Student Guide | ITCC UI',
      },
      {
        property: 'og:description',
        content:
          'Step-by-step guide for UI students: Registration, placement, document collection, training phases, and assessment. Three modules available: SWEP (8 weeks), SIWES (12/24 weeks).',
      },
      {
        property: 'og:image',
        content: '/process.webp',
      },
      {
        property: 'og:url',
        content: `${env.PUBLIC_SITE_URL}/process`,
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
        content: 'SIWES Process Guide - ITCC University of Ibadan',
      },
      {
        name: 'twitter:description',
        content:
          'Complete SIWES training process: Registration, placement, documents, assessment. Learn the step-by-step journey from start to seminar presentation.',
      },
      {
        name: 'twitter:image',
        content: '/process.webp',
      },
      {
        name: 'keywords',
        content:
          'SIWES process, SWEP process, industrial training steps, SIWES registration, placement letter, log book, work report, seminar presentation, SIWES assessment, training modules, 8 weeks SWEP, 12 weeks SIWES, 24 weeks SIWES, ITF Form 8, SCAF form, University of Ibadan SIWES guide, industrial attachment process',
      },
    ],
  }),
})

import { env } from 'env'

export function meta() {
  return [
    {
      title: 'SIWES Process & Training Guide - ITCC UI | University of Ibadan',
    },
    {
      name: 'description',
      content:
        'Complete guide to SIWES and SWEP industrial training process at University of Ibadan. Learn about registration, placement, required documents, assessment breakdown (Work Report 20%, Presentation 30%, Evaluation 25%), and training modules (8, 12, 24 weeks).',
    },
    {
      property: 'og:title',
      content: 'SIWES Training Process - Complete Student Guide | ITCC UI',
    },
    {
      property: 'og:description',
      content:
        'Step-by-step guide for UI students: Registration, placement, document collection, training phases, and assessment. Three modules available: SWEP (8 weeks), SIWES (12/24 weeks).',
    },
    {
      property: 'og:image',
      content: '/og-process.jpg',
    },
    {
      property: 'og:url',
      content: 'https://itcc.ui.edu.ng/process',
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
      content: 'SIWES Process Guide - ITCC University of Ibadan',
    },
    {
      name: 'twitter:description',
      content:
        'Complete SIWES training process: Registration, placement, documents, assessment. Learn the step-by-step journey from start to seminar presentation.',
    },
    {
      name: 'twitter:image',
      content: '/og-process.jpg',
    },
    {
      name: 'keywords',
      content:
        'SIWES process, SWEP process, industrial training steps, SIWES registration, placement letter, log book, work report, seminar presentation, SIWES assessment, training modules, 8 weeks SWEP, 12 weeks SIWES, 24 weeks SIWES, ITF Form 8, SCAF form, University of Ibadan SIWES guide, industrial attachment process',
    },
  ]
}

 function Process() {
  return (
    <div>
      <section
        id="hero"
        className="relative overflow-hidden bg-linear-to-b from-gray-50 to-white"
      >
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#000080] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#000080] rounded-full blur-3xl"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="rounded-full bg-[#000080] px-4 py-2 text-sm font-semibold text-white">
                  Student Guide
                </span>
              </div>

              <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Process of Industrial Training Programme
              </h1>

              <div className="h-1 w-24 bg-[#000080] rounded-full"></div>

              <p className="text-lg text-gray-700 leading-relaxed">
                The process of participating in Industrial Training begins with
                students' registration at the beginning of a new session. This
                registration is subject to the receipt of the list of eligible
                students from the participating departments and evidence of
                payment of the prescribed fees.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                Students are then issued with registration forms and student
                manual especially to those participating in the programme for
                the first time. The student manual explains what the students
                need to know concerning the programme from the beginning to a
                successful completion of the exercise.
              </p>

              <div className="rounded-lg bg-[#000080]/5 p-4 border border-[#000080]/20">
                <p className="text-sm text-gray-700">
                  <strong className="text-[#000080]">Important Note:</strong>{' '}
                  For health reasons, pregnant students are not allowed to
                  participate in SIWES. They are however allowed immediately
                  they are strong enough to cope with the rigours of the
                  industrial training.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-[#000080]/10 rounded-2xl blur-2xl"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#000080]/10">
                <img
                  src="/process.webp"
                  alt="Industrial Training Process"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#000080]/20 to-transparent"></div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-[#000080] flex items-center justify-center text-white font-bold text-xl">
                    1
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Step One
                    </p>
                    <p className="text-xs text-gray-600">
                      Registration Process
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#f9fafb"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>

      <section id="modules" className="relative bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-4 bg-linear-to-br from-[#000080]/5 to-transparent rounded-3xl"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-[#000080]/10">
                <img
                  src="modules.webp"
                  alt="Industrial Training Modules"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="absolute -top-6 -right-6 bg-[#000080] rounded-xl shadow-xl p-4 max-w-35">
                <p className="text-3xl font-bold text-white">3</p>
                <p className="text-xs text-white/80">Training Modules</p>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 max-w-35 border border-gray-100">
                <p className="text-3xl font-bold text-[#000080]">24</p>
                <p className="text-xs text-gray-600">Weeks Maximum</p>
              </div>
            </div>

            <div className="space-y-6 order-1 lg:order-2">
              <div className="inline-block">
                <span className="rounded-full bg-[#000080]/10 px-4 py-2 text-sm font-semibold text-[#000080]">
                  Training Structure
                </span>
              </div>

              <h2 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl">
                Modules of Industrial Training
              </h2>

              <div className="h-1 w-24 bg-[#000080] rounded-full"></div>

              <p className="text-lg text-gray-700 leading-relaxed">
                The Industrial Training Coordinating Centre runs three modules
                of Industrial Training Programmes as stated below. The Students'
                Work Experience Programme (SWEP) module has the objective of
                introducing students to shop floor activities.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                This is undertaken by only 200-Level students of Faculty of
                Technology. All the modules run during the long vacation at the
                end of each academic session except for the 6-month/24-Week
                module which runs from the beginning of mid-semester break.
              </p>

              <div className="space-y-4 pt-4">
                <div className="group flex items-center gap-4 rounded-xl bg-linear-to-r from-[#000080] to-[#000060] p-5 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#000080] font-bold text-lg">
                    1
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white/80">SWEP</p>
                    <p className="text-xl font-bold text-white">8 Weeks</p>
                  </div>
                  <div className="text-white/60 group-hover:text-white transition-colors">
                    →
                  </div>
                </div>

                <div className="group flex items-center gap-4 rounded-xl bg-linear-to-r from-[#000080] to-[#000060] p-5 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#000080] font-bold text-lg">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white/80">SIWES</p>
                    <p className="text-xl font-bold text-white">12 Weeks</p>
                  </div>
                  <div className="text-white/60 group-hover:text-white transition-colors">
                    →
                  </div>
                </div>

                <div className="group flex items-center gap-4 rounded-xl bg-linear-to-r from-[#000080] to-[#000060] p-5 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#000080] font-bold text-lg">
                    3
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white/80">SIWES</p>
                    <p className="text-xl font-bold text-white">24 Weeks</p>
                  </div>
                  <div className="text-white/60 group-hover:text-white transition-colors">
                    →
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="pre-training"
        className="relative bg-linear-to-b from-gray-50 to-white py-20 lg:py-28 overflow-hidden"
      >
        <div className="absolute top-20 right-0 w-72 h-72 bg-[#000080]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-[#000080]/5 rounded-full blur-3xl"></div>

        <div className="relative mx-auto max-w-7xl px-4">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="rounded-full bg-[#000080] px-5 py-2 text-sm font-semibold text-white">
                Pre-Training Phase
              </span>
            </div>
            <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
              Before You Begin
            </h2>
            <div className="mx-auto h-1 w-24 bg-[#000080] rounded-full"></div>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-[#000080] flex items-center justify-center text-white font-bold">
                  1
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Seeking Industrial Training Placement
                </h3>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                Although it is the statutory duty of the Centre to seek relevant
                training jobs for the students, participants who have good links
                are given customised letter of introduction to assist in
                securing the desired placement slots.
              </p>

              <div className="rounded-xl bg-[#000080]/5 p-5 border-l-4 border-[#000080]">
                <p className="text-gray-700">
                  Students who are successful in their self-efforts need to
                  submit their acceptance letter for job verification. This
                  means that submission of an acceptance letter by the student
                  is not a guarantee that such a student will be posted to the
                  particular company.
                </p>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                Places that are considered as not relevant or sub-standard are
                not approved for the training. Majority of the students are
                posted to jobs sourced by the Centre thus we conduct placement
                interview for the students before the placement exercise proper.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -inset-2 bg-linear-to-br from-[#000080]/10 to-transparent rounded-3xl"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#000080]/10">
                <img
                  src="/seeking.webp"
                  alt="Seeking Placement"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#000080]/30 to-transparent"></div>
              </div>

              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-4 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <p className="text-sm font-semibold text-gray-900">
                    SIWES mode activated
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#000080]/10">
                <img
                  src="training.webp"
                  alt="Training Commencement"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="absolute -bottom-6 -left-6 bg-[#000080] rounded-xl shadow-xl p-5 max-w-45">
                <div className="flex items-start gap-3">
                  <div className="shrink-0 text-3xl">📋</div>
                  <div>
                    <p className="text-lg font-bold text-white">6</p>
                    <p className="text-xs text-white/80">Required Documents</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 order-1 lg:order-2">
              <div className="flex items-center gap-3">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-[#000080] flex items-center justify-center text-white font-bold">
                  2
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Commencement of Industrial Training
                </h3>
              </div>

              <div className="rounded-xl bg-linear-to-br from-[#000080] to-[#000060] p-6">
                <p className="text-lg text-white font-semibold">
                  Training starts the day training documents are collected.
                </p>
                <p className="text-white/80 mt-2">
                  Students must personally sign the collection and submission
                  forms at the Centre so that each participant is responsible
                  and accountable for the training documents so collected.
                </p>
              </div>

              <h4 className="text-xl font-bold text-gray-900 pt-4">
                Documents to Collect:
              </h4>

              <div className="space-y-4">
                <div className="group rounded-xl bg-white p-5 shadow-md border border-gray-100 hover:border-[#000080] hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">
                        General Instructions
                      </h5>
                      <p className="text-sm text-gray-600">
                        In addition to the students' manual, gives more
                        information on how to handle each of the training
                        documents.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group rounded-xl bg-white p-5 shadow-md border border-gray-100 hover:border-[#000080] hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">
                        Placement Letter
                      </h5>
                      <p className="text-sm text-gray-600">
                        Formal letter officially posting the student to the
                        designated establishment. Must be collected personally
                        from ITCC and submitted to the employer at commencement.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group rounded-xl bg-white p-5 shadow-md border border-gray-100 hover:border-[#000080] hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">
                        Job Reporting Form
                      </h5>
                      <p className="text-sm text-gray-600">
                        Evidence of commencement of training. To be filled and
                        submitted to ITCC within two weeks of training start.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group rounded-xl bg-white p-5 shadow-md border border-gray-100 hover:border-[#000080] hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">
                        SCAF Form
                      </h5>
                      <p className="text-sm text-gray-600">
                        ITF Form for monitoring. To be submitted to ITF Area
                        Office nearest to place of training. Only for 6-month
                        SIWES students.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group rounded-xl bg-white p-5 shadow-md border border-gray-100 hover:border-[#000080] hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">
                        Training Log Book
                      </h5>
                      <p className="text-sm text-gray-600">
                        Booklet for daily activity summary. To be filled daily
                        and endorsed weekly by workplace supervisor. Your daily
                        diary checked by supervisors.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group rounded-xl bg-white p-5 shadow-md border border-gray-100 hover:border-[#000080] hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">
                        Employers' Evaluation Form
                      </h5>
                      <p className="text-sm text-gray-600">
                        To be filled by employer after SIWES completion. Forms
                        part of grading and must be submitted under confidential
                        covers.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group rounded-xl bg-white p-5 shadow-md border border-gray-100 hover:border-[#000080] hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">
                        ITF Form 8
                      </h5>
                      <p className="text-sm text-gray-600">
                        End-of-programme report sheet. Used by ITF to facilitate
                        payment of SIWES allowance. Only for 6-month training
                        students.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="post-training"
        className="relative bg-white py-20 lg:py-28 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(#000080 1px, transparent 1px), linear-gradient(90deg, #000080 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-1 bg-[#000080] rounded-full"></div>
              <span className="rounded-full bg-linear-to-r from-[#000080] to-[#000060] px-6 py-2.5 text-sm font-semibold text-white shadow-lg">
                3rd & Final Phase
              </span>
              <div className="w-12 h-1 bg-[#000080] rounded-full"></div>
            </div>
            <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
              Post-Training Excellence
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Showcase your achievements and complete your training journey
            </p>
          </div>

          <div className="mb-24">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-linear-to-br from-[#000080] to-[#000060] flex items-center justify-center text-white font-bold shadow-lg">
                    🎤
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">
                    Seminar Presentation
                  </h3>
                </div>

                <p className="text-lg text-gray-700 leading-relaxed">
                  At the conclusion of the training programme, students must
                  submit a Work Report detailing the experience gained,
                  contribution to the company, challenges faced and
                  recommendation on the way the programme can be enhanced.
                </p>

                <div className="rounded-2xl bg-linear-to-br from-[#000080] via-[#000070] to-[#000060] p-8 shadow-2xl">
                  <h4 className="text-xl font-bold text-white mb-4">
                    Presentation Requirements
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold mt-0.5">
                        ✓
                      </div>
                      <p className="text-white/90">
                        PowerPoint presentation format
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold mt-0.5">
                        ✓
                      </div>
                      <p className="text-white/90">
                        Summary of experience gained
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold mt-0.5">
                        ✓
                      </div>
                      <p className="text-white/90">
                        Your contributions to the company
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold mt-0.5">
                        ✓
                      </div>
                      <p className="text-white/90">
                        Challenges overcome during training
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold mt-0.5">
                        ✓
                      </div>
                      <p className="text-white/90">
                        Bridging theory and practice
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#000080]/5 p-5 border-l-4 border-[#000080]">
                  <p className="text-sm font-semibold text-[#000080] mb-2">
                    Assessment Panel
                  </p>
                  <p className="text-gray-700">
                    Jointly assessed by lecturers from the departments and
                    industrial coordinators
                  </p>
                </div>
              </div>

              <div className="relative">
                {/* Image with 3D Effect */}
                <div className="absolute -inset-6 bg-linear-to-br from-[#000080]/20 via-[#000080]/5 to-transparent rounded-3xl blur-2xl"></div>
                <div className="relative">
                  <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-300">
                    <img
                      src="/itStudentPresenting.jpg"
                      alt="Seminar Presentation"
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#000080]/40 to-transparent"></div>
                  </div>

                  <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-2xl p-6 border-2 border-[#000080]/10">
                    <div className="text-center">
                      <div className="text-5xl mb-2">🏆</div>
                      <p className="text-2xl font-bold text-[#000080]">30%</p>
                      <p className="text-xs text-gray-600 font-semibold">
                        Weight
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-300">
                <img
                  src='/assessment.webp'
                  alt="Assessment Process"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-br from-[#000080]/30 to-transparent"></div>
              </div>

              <div className="absolute -bottom-8 -right-8 bg-linear-to-br from-[#000080] to-[#000060] rounded-full w-32 h-32 flex items-center justify-center shadow-2xl border-4 border-white">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">100%</p>
                  <p className="text-xs text-white/80">Total</p>
                </div>
              </div>
            </div>

            <div className="space-y-6 order-1 lg:order-2">
              <div className="flex items-center gap-3">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-linear-to-br from-[#000080] to-[#000060] flex items-center justify-center text-white font-bold shadow-lg">
                  📊
                </div>
                <h3 className="text-3xl font-bold text-gray-900">
                  Assessment Breakdown
                </h3>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                Your industrial training is assessed through multiple components
                as approved by NUC, ensuring a comprehensive evaluation of your
                experience.
              </p>

              <div className="space-y-3 pt-4">
                <div className="group rounded-xl bg-white p-5 shadow-lg border-2 border-gray-100 hover:border-[#000080] transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold">
                        1
                      </div>
                      <h5 className="font-bold text-gray-900">Work Report</h5>
                    </div>
                    <span className="text-2xl font-bold text-[#000080]">
                      20%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-[#000080] to-[#000060] rounded-full"
                      style={{ width: '20%' }}
                    ></div>
                  </div>
                </div>

                <div className="group rounded-xl bg-white p-5 shadow-lg border-2 border-gray-100 hover:border-[#000080] transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold">
                        2
                      </div>
                      <h5 className="font-bold text-gray-900">
                        Seminar Presentation
                      </h5>
                    </div>
                    <span className="text-2xl font-bold text-[#000080]">
                      30%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-[#000080] to-[#000060] rounded-full"
                      style={{ width: '30%' }}
                    ></div>
                  </div>
                </div>

                <div className="group rounded-xl bg-white p-5 shadow-lg border-2 border-gray-100 hover:border-[#000080] transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold">
                        3
                      </div>
                      <h5 className="font-bold text-gray-900">
                        Employers' Evaluation
                      </h5>
                    </div>
                    <span className="text-2xl font-bold text-[#000080]">
                      25%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-[#000080] to-[#000060] rounded-full"
                      style={{ width: '25%' }}
                    ></div>
                  </div>
                </div>

                <div className="group rounded-xl bg-white p-5 shadow-lg border-2 border-gray-100 hover:border-[#000080] transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold">
                        4
                      </div>
                      <h5 className="font-bold text-gray-900">
                        Industrial Supervision
                      </h5>
                    </div>
                    <span className="text-2xl font-bold text-[#000080]">
                      15%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-[#000080] to-[#000060] rounded-full"
                      style={{ width: '15%' }}
                    ></div>
                  </div>
                </div>

                <div className="group rounded-xl bg-white p-5 shadow-lg border-2 border-gray-100 hover:border-[#000080] transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#000080]/10 flex items-center justify-center text-[#000080] font-bold">
                        5
                      </div>
                      <h5 className="font-bold text-gray-900">Logbook</h5>
                    </div>
                    <span className="text-2xl font-bold text-[#000080]">
                      10%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-[#000080] to-[#000060] rounded-full"
                      style={{ width: '10%' }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-linear-to-r from-[#000080]/10 to-[#000080]/5 p-5 border border-[#000080]/20 mt-6">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">✓</div>
                  <div>
                    <p className="text-sm font-semibold text-[#000080]">
                      NUC Approved
                    </p>
                    <p className="text-xs text-gray-600">
                      Assessment methods approved by National Universities
                      Commission
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 opacity-5">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#000080"
              d="M0,32L48,37.3C96,43,192,53,288,58.7C384,64,480,64,576,58.7C672,53,768,43,864,48C960,53,1056,75,1152,74.7C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>
    </div>
  )
}
