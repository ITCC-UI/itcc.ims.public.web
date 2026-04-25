# ITCC UI - Industrial Training Coordination Centre

The official landing page for the ITCC (Industrial Training Coordination Centre) at the University of Ibadan. This portal provides comprehensive information about SIWES (Students' Industrial Work Experience Scheme) and SWEP (Students' Work Experience Programme) for UI students.

## About

ITCC UI serves as the central hub for all industrial training information at the University of Ibadan. The platform showcases:

- **Management Team** - Meet the experienced leadership coordinating SIWES programs
- **Training Process** - Complete guide to SIWES and SWEP procedures
- **Stakeholders** - Understanding the SIWES ecosystem (ITF, NUC, Employers, etc.)
- **Faculties & Departments** - Explore participating academic units
- **Tech Team** - The student developers behind the digital transformation

Built with modern web technologies for optimal performance and SEO.

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start)
- **Routing**: [TanStack Router](https://tanstack.com/router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **TypeScript**: Full type safety throughout
- **Linting**: ESLint + Prettier

## Prerequisites

- Node.js 18+
- npm or pnpm

## Installation

1. **Clone the repository**

```bash
git clone https://github.com/ITCC-UI/itcc.ims.public.web.git
cd itcc.ims.public.web
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

```bash
cp env.example .env
```

4. **Configure your `.env` file** with the required variables (see below)

5. **Start the development server**

```bash
npm run dev
```

## Environment Variables

Create a `.env` file based on `env.example`:

```env
# Site Configuration
VITE_PUBLIC_SITE_URL=http://localhost:3000
VITE_API_URL=https://your-api-url.com/api/v1

# Portal URLs
VITE_STUDENT_PORTAL_URL=https://your-student-portal-url.com
VITE_STAFF_PORTAL_URL=https://your-staff-portal-url.com
VITE_DEPARTMENT_PORTAL_URL=https://your-department-portal-url.com

# ITCC Contact Information
VITE_ITCC_NAME=ITCC UI
VITE_ITCC_ADDRESS=Ibadan 200132, Oyo
VITE_ITCC_EMAIL=itcc@ui.edu.ng
VITE_ITCC_PHONE=+234-XXX-XXX-XXXX

# Social Media Links (optional - only include what you need)
VITE_SOCIAL_FACEBOOK=https://facebook.com/page
VITE_SOCIAL_YOUTUBE=https://youtube.com/channel
VITE_SOCIAL_EMAIL=mailto:info@example.com
VITE_SOCIAL_LINKEDIN=https://linkedin.com/company
VITE_SOCIAL_GITHUB=https://github.com/org
VITE_SOCIAL_TWITTER=https://x.com/user
VITE_SOCIAL_INSTAGRAM=https://instagram.com/user
```

## Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm run check        # Run all checks (lint + typecheck)

# Testing
npm run test         # Run tests with Vitest
```

## Project Structure

```
src/
├── components/
│   ├── dev/           # Devs page components
│   ├── entities/      # Faculty/department components
│   ├── management/   # Team member components
│   └── ui/           # Shared UI components (Navbar, Footer, etc.)
├── routes/
│   ├── __root.tsx    # Root layout with global SEO
│   ├── index.tsx     # Homepage
│   ├── management/   # Management team page
│   ├── process/      # SIWES process guide
│   ├── stakeholders/ # SIWES ecosystem page
│   ├── entities/     # Faculties & departments
│   └── devs/         # Development team
└── utils/
    ├── api.ts        # API fetch wrapper
    ├── seo.ts        # SEO utilities & structured data
    └── sitemap.ts    # Sitemap generator
```

## Features

### SEO Optimized

- Comprehensive meta tags for all pages
- JSON-LD structured data (Organization, WebSite, Breadcrumbs)
- Open Graph and Twitter Card support
- Canonical URLs
- Geo tagging for local SEO

### Dynamic Configuration

- All URLs and contact info from environment variables
- Conditionally rendered social links
- Portal URLs configurable per deployment

### Responsive Design

- Mobile-first approach
- Optimized for all screen sizes
- Smooth animations and transitions

## Deployment

The site can be deployed to any static hosting platform:

```bash
npm run build
```

The built files will be in the `dist` directory.

## API Integration

The site fetches dynamic content from the ITCC API:

- **Faculties & Departments**: `/public/programmes/faculty/departments/`
- **Contributors**: `/public/contributors`

The API utility (`src/utils/api.ts`) handles all fetch requests with error handling.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is proprietary to the Industrial Training Coordination Centre, University of Ibadan.

---

Built with ❤️ and [TanStack Start](https://tanstack.com/start) by [Bolarinwa](https://github.com/TLTechbender)
