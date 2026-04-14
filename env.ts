const loadEnv = () => {
  return {
    PUBLIC_SITE_URL: import.meta.env.VITE_PUBLIC_SITE_URL,
    API_URL: import.meta.env.VITE_API_URL,
    STUDENT_PORTAL_URL: import.meta.env.VITE_STUDENT_PORTAL_URL,
    STAFF_PORTAL_URL: import.meta.env.VITE_STAFF_PORTAL_URL,
    DEPARTMENT_PORTAL_URL: import.meta.env.VITE_DEPARTMENT_PORTAL_URL,
    ITCC_NAME: import.meta.env.VITE_ITCC_NAME ?? 'ITCC UI',
    ITCC_ADDRESS: import.meta.env.VITE_ITCC_ADDRESS ?? 'Ibadan 200132, Oyo',
    ITCC_EMAIL: import.meta.env.VITE_ITCC_EMAIL,
    ITCC_PHONE: import.meta.env.VITE_ITCC_PHONE,
    SOCIAL_FACEBOOK: import.meta.env.VITE_SOCIAL_FACEBOOK,
    SOCIAL_YOUTUBE: import.meta.env.VITE_SOCIAL_YOUTUBE,
    SOCIAL_EMAIL: import.meta.env.VITE_SOCIAL_EMAIL,
    SOCIAL_LINKEDIN: import.meta.env.VITE_SOCIAL_LINKEDIN,
    SOCIAL_GITHUB: import.meta.env.VITE_SOCIAL_GITHUB,
    SOCIAL_TWITTER: import.meta.env.VITE_SOCIAL_TWITTER,
    SOCIAL_INSTAGRAM: import.meta.env.VITE_SOCIAL_INSTAGRAM,
  }
}

export const env = loadEnv()
