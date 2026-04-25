import { env } from '../../env'

export const api = {
  async get<T>(path: string): Promise<T> {
    const baseUrl = env.API_URL

    const cleanPath = path.startsWith('/') ? path.slice(1) : path
    const url = `${baseUrl}/${cleanPath}`

    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`)
    }
    return response.json()
  },
}
