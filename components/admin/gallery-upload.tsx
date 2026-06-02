"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { Upload, X, Loader2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@clerk/nextjs"
import { uploadImage } from "@/lib/api"

interface GalleryUploadProps {
  value: string[]
  onChange: (urls: string[]) => void
  className?: string
}

export function GalleryUpload({ value = [], onChange, className }: GalleryUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { getToken } = useAuth()

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    try {
      const token = await getToken()
      if (!token) throw new Error("Not authenticated")
      
      const uploadPromises = Array.from(files).map(file => uploadImage(file, token))
      const results = await Promise.all(uploadPromises)
      const newUrls = results.map(r => r.url)
      onChange([...value, ...newUrls])
    } catch (error) {
      console.error("Upload failed:", error)
      alert("Failed to upload images")
    } finally {
      setIsUploading(false)
      if (inputRef.current) {
        inputRef.current.value = ""
      }
    }
  }

  const handleRemove = (index: number) => {
    const newValue = [...value]
    newValue.splice(index, 1)
    onChange(newValue)
  }

  return (
    <div className={className}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleUpload}
        className="hidden"
      />
      
      <div className="grid grid-cols-3 gap-3">
        {value.map((url, index) => (
          <div key={index} className="relative aspect-video bg-neutral-100 rounded-lg overflow-hidden group">
            <Image
              src={url}
              alt={`Gallery image ${index + 1}`}
              fill
              className="object-cover"
            />
            <button
              type="button"
              onClick={() => handleRemove(index)}
              className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          className="aspect-video border-2 border-dashed border-neutral-300 rounded-lg flex flex-col items-center justify-center gap-1 text-neutral-500 hover:border-neutral-400 hover:text-neutral-600 transition-colors"
        >
          {isUploading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <>
              <Plus className="w-6 h-6" />
              <span className="text-xs">Add Images</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
