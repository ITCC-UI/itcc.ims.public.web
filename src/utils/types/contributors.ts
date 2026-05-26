export interface SocialContacts {
  GitHub?: string
  LinkedIn?: string
  Twitter?: string
  Email?: string
  Phone?: string
  [key: string]: string | undefined
}

export interface Contributor {
  id: string
  name: string
  department: string
  category: string
  portrait: string
  roles: string[]
  contribution: string
  personal_comment: string
  social_contacts: SocialContacts
}

export interface ContributorsResponse {
  count: number
  next: string | null
  previous: string | null
  results: Contributor[]
}
