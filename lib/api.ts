// API configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_PYTHON_BACKEND_URL || 'http://localhost:8000'

// Types for the site data
export interface Profile {
  id: number
  name: string
  title: string
  imageUrl: string
}

export interface Contact {
  id: number
  email: string
  location: string
  instagramUrl?: string
  linkedinUrl?: string
  behanceUrl?: string
  dribbbleUrl?: string
}

export interface About {
  id: number
  bio: string
  yearsExperience: string
  projectsCompleted: string
  awardsWon: string
}

export interface Project {
  id: number
  title: string
  coverImage: string
  year: string
  location: string
  category: string
  area: string
  description: string
  details: string
  gallery: string[]
  isActive: boolean
  sortOrder: number
}

export interface SiteData {
  profile: Profile
  contact: Contact
  about: About
  projects: Project[]
}

// API client functions
export async function fetchSiteData(): Promise<SiteData> {
  const res = await fetch(`${API_BASE_URL}/api/site-data`, {
    next: { revalidate: 60 } // Cache for 60 seconds
  })
  if (!res.ok) throw new Error('Failed to fetch site data')
  return res.json()
}

export async function fetchProjects(): Promise<Project[]> {
  const res = await fetch(`${API_BASE_URL}/api/projects`)
  if (!res.ok) throw new Error('Failed to fetch projects')
  return res.json()
}

export async function fetchProject(id: number): Promise<Project> {
  const res = await fetch(`${API_BASE_URL}/api/projects/${id}`)
  if (!res.ok) throw new Error('Failed to fetch project')
  return res.json()
}

// Admin API functions (require auth token)
export async function adminFetch(endpoint: string, options: RequestInit = {}, token?: string) {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  }
  
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })
  
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: 'Unknown error' }))
    throw new Error(error.detail || 'Request failed')
  }
  
  return res.json()
}

export async function updateProfile(data: Partial<Profile>, token: string) {
  return adminFetch('/api/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  }, token)
}

export async function updateContact(data: Partial<Contact>, token: string) {
  return adminFetch('/api/contact', {
    method: 'PUT',
    body: JSON.stringify(data),
  }, token)
}

export async function updateAbout(data: Partial<About>, token: string) {
  return adminFetch('/api/about', {
    method: 'PUT',
    body: JSON.stringify(data),
  }, token)
}

export async function createProject(data: Omit<Project, 'id'>, token: string) {
  return adminFetch('/api/projects', {
    method: 'POST',
    body: JSON.stringify(data),
  }, token)
}

export async function updateProject(id: number, data: Partial<Project>, token: string) {
  return adminFetch(`/api/projects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }, token)
}

export async function deleteProject(id: number, token: string) {
  return adminFetch(`/api/projects/${id}`, {
    method: 'DELETE',
  }, token)
}

export async function uploadImage(file: File, token: string): Promise<{ url: string }> {
  const formData = new FormData()
  formData.append('file', file)
  
  const res = await fetch(`${API_BASE_URL}/api/upload`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  })
  
  if (!res.ok) throw new Error('Failed to upload image')
  return res.json()
}
