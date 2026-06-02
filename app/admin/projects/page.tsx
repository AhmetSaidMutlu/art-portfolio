"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Pencil, Trash2, Loader2, Eye, EyeOff } from "lucide-react"
import { API_BASE_URL, deleteProject, updateProject, type Project } from "@/lib/api"

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<number | null>(null)
  const { getToken } = useAuth()

  const fetchProjects = async () => {
    try {
      const token = await getToken()
      const res = await fetch(`${API_BASE_URL}/api/projects/all`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      })
      if (!res.ok) throw new Error("Failed to fetch projects")
      const data = await res.json()
      setProjects(data)
    } catch (error) {
      console.error("Error fetching projects:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return
    
    setDeleting(id)
    try {
      const token = await getToken()
      if (!token) throw new Error("Not authenticated")
      await deleteProject(id, token)
      setProjects(projects.filter(p => p.id !== id))
    } catch (error) {
      console.error("Error deleting project:", error)
      alert("Failed to delete project")
    } finally {
      setDeleting(null)
    }
  }

  const toggleActive = async (project: Project) => {
    try {
      const token = await getToken()
      if (!token) throw new Error("Not authenticated")
      await updateProject(project.id, { isActive: !project.isActive }, token)
      setProjects(projects.map(p => 
        p.id === project.id ? { ...p, isActive: !p.isActive } : p
      ))
    } catch (error) {
      console.error("Error updating project:", error)
      alert("Failed to update project")
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Projects</h1>
          <p className="text-neutral-500 mt-1">Manage your portfolio projects</p>
        </div>
        <Link href="/admin/projects/new">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Add Project
          </Button>
        </Link>
      </div>

      {projects.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-neutral-500 mb-4">No projects yet</p>
            <Link href="/admin/projects/new">
              <Button>Add your first project</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {projects.map((project) => (
            <Card key={project.id} className={!project.isActive ? "opacity-60" : ""}>
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-32 h-20 relative bg-neutral-100 rounded-lg overflow-hidden flex-shrink-0">
                    {project.coverImage ? (
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-neutral-400 text-xs">
                        No image
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg truncate">{project.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-neutral-500 mt-1">
                      {project.year && <span>{project.year}</span>}
                      {project.category && <span>{project.category}</span>}
                      {project.location && <span>{project.location}</span>}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleActive(project)}
                      title={project.isActive ? "Hide project" : "Show project"}
                    >
                      {project.isActive ? (
                        <Eye className="w-4 h-4" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </Button>
                    
                    <Link href={`/admin/projects/${project.id}`}>
                      <Button variant="ghost" size="icon">
                        <Pencil className="w-4 h-4" />
                      </Button>
                    </Link>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(project.id)}
                      disabled={deleting === project.id}
                      className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    >
                      {deleting === project.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
