"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Save } from "lucide-react"
import { API_BASE_URL, updateContact, type Contact } from "@/lib/api"

export default function ContactPage() {
  const { getToken } = useAuth()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState<Partial<Contact>>({
    email: "",
    location: "",
    instagramUrl: "",
    linkedinUrl: "",
    behanceUrl: "",
    dribbbleUrl: "",
  })

  useEffect(() => {
    async function fetchContact() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/contact`)
        if (res.ok) {
          const data = await res.json()
          if (data) {
            setFormData({
              email: data.email || "",
              location: data.location || "",
              instagramUrl: data.instagramUrl || "",
              linkedinUrl: data.linkedinUrl || "",
              behanceUrl: data.behanceUrl || "",
              dribbbleUrl: data.dribbbleUrl || "",
            })
          }
        }
      } catch (error) {
        console.error("Error fetching contact:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchContact()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const token = await getToken()
      if (!token) throw new Error("Not authenticated")
      await updateContact(formData, token)
      alert("Contact information saved successfully!")
    } catch (error) {
      console.error("Error saving contact:", error)
      alert("Failed to save contact information")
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
        <h1 className="text-3xl font-bold text-neutral-900">Contact Information</h1>
        <p className="text-neutral-500 mt-1">Manage your contact details and social links</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Contact Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="hello@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="New York, USA"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Social Links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="instagramUrl">Instagram URL</Label>
              <Input
                id="instagramUrl"
                value={formData.instagramUrl}
                onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
                placeholder="https://instagram.com/username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
              <Input
                id="linkedinUrl"
                value={formData.linkedinUrl}
                onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                placeholder="https://linkedin.com/in/username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="behanceUrl">Behance URL</Label>
              <Input
                id="behanceUrl"
                value={formData.behanceUrl}
                onChange={(e) => setFormData({ ...formData, behanceUrl: e.target.value })}
                placeholder="https://behance.net/username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dribbbleUrl">Dribbble URL</Label>
              <Input
                id="dribbbleUrl"
                value={formData.dribbbleUrl}
                onChange={(e) => setFormData({ ...formData, dribbbleUrl: e.target.value })}
                placeholder="https://dribbble.com/username"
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
