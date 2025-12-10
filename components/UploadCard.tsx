"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Upload, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadCardProps {
  onImageSelect: (imageData: string, blurIntensity: number) => void
}

export default function UploadCard({ onImageSelect }: UploadCardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [blurIntensity, setBlurIntensity] = useState(5)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const ACCEPTED_FORMATS = ["image/jpeg", "image/png", "image/jpg"]
  const MAX_FILE_SIZE = 3 * 1024 * 1024

  const handleFile = (file: File) => {
    if (!ACCEPTED_FORMATS.includes(file.type)) {
      alert("Please upload a JPG, JPEG, or PNG image.")
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      alert("File size must be less than 3MB.")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setPreview(result)
      setFileName(file.name)
    }
    reader.readAsDataURL(file)
  }

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleClear = () => {
    setPreview(null)
    setFileName(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleUpload = () => {
    if (preview) {
      onImageSelect(preview, blurIntensity)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full"
    >
      <div
        className={cn(
          "relative rounded-xl border transition-all duration-300",
          "bg-card shadow-sm hover:shadow-md",
          isDragging ? "border-primary bg-primary/5 scale-[1.02]" : "border-border/60 hover:border-primary/40",
        )}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="p-8 md:p-12">
          {!preview ? (
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="text-center space-y-6">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="flex justify-center"
              >
                <div className="p-3 bg-primary/8 rounded-full">
                  <Upload className="w-7 h-7 text-primary" />
                </div>
              </motion.div>

              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-semibold text-foreground">Drag & Drop your image here</h3>
                <p className="text-muted-foreground text-sm md:text-base">or click below to browse your files</p>
              </div>

              <p className="text-xs md:text-sm text-muted-foreground/80">Supported: JPG, JPEG, PNG • Max 3MB</p>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="mt-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium 
                           hover:bg-primary/90 transition-colors duration-200 text-sm"
              >
                Browse Files
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png"
                onChange={handleInputChange}
                className="hidden"
              />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="relative group">
                <img
                  src={preview || "/placeholder.svg"}
                  alt="Preview"
                  className="w-full max-h-96 object-contain rounded-lg"
                />
                <button
                  onClick={handleClear}
                  className="absolute top-2 right-2 p-2 bg-muted/80 hover:bg-muted 
                            text-foreground rounded-full transition-colors duration-200 opacity-0 
                            group-hover:opacity-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <p className="text-xs md:text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">File:</span> {fileName}
                </p>

                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs md:text-sm font-medium text-foreground">Blur Intensity</label>
                    <span className="text-xs md:text-sm font-semibold text-primary">{blurIntensity}/5</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={blurIntensity}
                    onChange={(e) => setBlurIntensity(Number(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground/60">
                    <span>Light</span>
                    <span>Heavy</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={handleClear}
                    className="flex-1 px-4 py-2 bg-secondary text-foreground cursor-pointer
                              rounded-lg font-medium text-sm hover:bg-secondary/80 transition-colors duration-200"
                  >
                    Change Image
                  </button>
                  <button
                    onClick={handleUpload}
                    className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg cursor-pointer 
                              font-medium text-sm hover:bg-primary/90 transition-colors duration-200"
                  >
                    Blur Faces
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
