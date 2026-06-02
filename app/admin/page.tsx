"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useAuth } from "@clerk/nextjs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FolderOpen, Phone, User, Info, ExternalLink, Loader2 } from "lucide-react"
import { API_BASE_URL, type SiteData } from "@/lib/api"

export default function AdminDashboard() {
  const [data, setData] = useState<SiteData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { getToken } = useAuth()

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/site-data`)
        if (!res.ok) throw new Error("Failed to fetch data")
        const siteData = await res.json()
        setData(siteData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load data")
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          <p className="font-medium">Error loading data</p>
          <p className="text-sm mt-1">{error}</p>
          <p className="text-sm mt-2">Make sure the Python backend is running at {API_BASE_URL}</p>
        </div>
      </div>
    )
  }

  const stats = [
    { 
      title: "Projects", 
      value: data?.projects?.length || 0, 
      icon: FolderOpen, 
      href: "/admin/projects",
      color: "bg-blue-500"
    },
    { 
      title: "Contact Info", 
      value: data?.contact ? "Configured" : "Not set", 
      icon: Phone, 
      href: "/admin/contact",
      color: "bg-green-500"
    },
    { 
      title: "About Section", 
      value: data?.about ? "Configured" : "Not set", 
      icon: Info, 
      href: "/admin/about",
      color: "bg-purple-500"
    },
    { 
      title: "Profile", 
      value: data?.profile?.name || "Not set", 
      icon: User, 
      href: "/admin/profile",
      color: "bg-orange-500"
    },
  ]

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Dashboard</h1>
          <p className="text-neutral-500 mt-1">Manage your portfolio content</p>
        </div>
        <Link href="/" target="_blank">
          <Button variant="outline" className="gap-2">
            <ExternalLink className="w-4 h-4" />
            View Site
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Link key={stat.href} href={stat.href}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-neutral-500">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <stat.icon className="w-4 h-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4">
          <Link href="/admin/projects/new">
            <Button>Add New Project</Button>
          </Link>
          <Link href="/admin/profile">
            <Button variant="outline">Edit Profile</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
