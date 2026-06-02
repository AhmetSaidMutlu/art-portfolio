"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Save } from "lucide-react"
import { API_BASE_URL, updateAbout, type About } from "@/lib/api"

export default function AboutPage() {
  const { getToken } = useAuth()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState<Partial<About>>({
    bio: "",
    yearsExperience: "",
    projectsCompleted: "",
    awardsWon: "",
  })

  useEffect(() => {
    async function fetchAbout() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/about`)
        if (res.ok) {
          const data = await res.json()
          if (data) {
            setFormData({
              bio: data.bio || "",
              yearsExperience: data.yearsExperience || "",
              projectsCompleted: data.projectsCompleted || "",
              awardsWon: data.awardsWon || "",
            })
          }
        }
      } catch (error) {
        console.error("Error fetching about:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchAbout()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const token = await getToken()
      if (!token) throw new Error("Not authenticated")
      await updateAbout(formData, token)
      alert("About information saved successfully!")
    } catch (error) {
      console.error("Error saving about:", error)
      alert("Failed to save about information")
    } finally {
      setSaving(false)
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
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">About Section</h1>
        <p className="text-neutral-500 mt-1">Manage your bio and statistics</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Biography</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Write something about yourself..."
                rows={6}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="yearsExperience">Years of Experience</Label>
              <Input
                id="yearsExperience"
                value={formData.yearsExperience}
                onChange={(e) => setFormData({ ...formData, yearsExperience: e.target.value })}
                placeholder="10+"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="projectsCompleted">Projects Completed</Label>
              <Input
                id="projectsCompleted"
                value={formData.projectsCompleted}
                onChange={(e) => setFormData({ ...formData, projectsCompleted: e.target.value })}
                placeholder="150+"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="awardsWon">Awards Won</Label>
              <Input
                id="awardsWon"
                value={formData.awardsWon}
                onChange={(e) => setFormData({ ...formData, awardsWon: e.target.value })}
                placeholder="25+"
              />
            </div>
          </CardContent>
        </Card>

        <Button type="submit" disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </form>
    </div>
  )
}
