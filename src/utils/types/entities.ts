export interface Department {
  id: string
  name: string
}

export interface Faculty {
  id: string
  name: string
  banner: string | null
  departments: Department[]
}

export interface FacultiesResponse {
  count: number
  next: string | null
  previous: string | null
  results: Faculty[]
}
