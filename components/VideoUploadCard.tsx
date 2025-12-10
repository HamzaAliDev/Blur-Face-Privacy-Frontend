"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Video, AlertCircle } from "lucide-react"

interface VideoUploadCardProps {
  onVideoSelect: (videoData: string, fileName: string, blurIntensity: number) => void
}

export default function VideoUploadCard({ onVideoSelect }: VideoUploadCardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [blurIntensity, setBlurIntensity] = useState(5)
  const [fileName, setFileName] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const ALLOWED_FORMATS = ["video/mp4", "video/webm", "video/quicktime"]
  const MAX_FILE_SIZE = 30 * 1024 * 1024 // 30MB

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(e.type === "dragenter" || e.type === "dragover")
  }

  const processFile = (file: File) => {
    setError(null)

    if (!ALLOWED_FORMATS.includes(file.type)) {
      setError("Please upload a valid video file (MP4, WebM, or MOV)")
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Video file is too large. Maximum size is 30MB")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setFileName(file.name)
      onVideoSelect(result, file.name, blurIntensity)
    }
    reader.onerror = () => {
      setError("Failed to read video file. Please try again.")
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    handleDrag(e)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      processFile(files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files?.length) {
      processFile(files[0])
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
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-200 cursor-pointer ${
          isDragging
            ? "border-primary bg-primary/5"
            : "border-border/50 bg-muted/30 hover:border-primary/50 hover:bg-primary/3"
        }`}
      >
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov"
          onChange={handleFileInput}
          className="hidden"
          aria-label="Upload video file"
        />

        {/* Content */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
          onClick={() => fileInputRef.current?.click()}
          className="flex flex-col items-center justify-center gap-4"
        >
          <motion.div
            animate={{ y: isDragging ? -5 : 0 }}
            transition={{ duration: 0.2 }}
            className="p-4 bg-primary/10 rounded-full"
          >
            <Video className="w-8 h-8 text-primary" />
          </motion.div>

          <div>
            <p className="text-lg font-semibold text-foreground mb-1">Upload your video</p>
            <p className="text-sm text-muted-foreground">Drag and drop your video here, or click to browse</p>
          </div>

          <div className="flex gap-2 text-xs text-muted-foreground/70">
            <span>MP4</span>
            <span>•</span>
            <span>WebM</span>
            <span>•</span>
            <span>MOV</span>
            <span>•</span>
            <span>Max 30MB</span>
          </div>
        </motion.div>
      </div>

      {/* Error state */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4 p-4 bg-destructive/10 border border-destructive/30 rounded-lg flex items-center gap-3"
        >
          <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
          <p className="text-sm text-destructive">{error}</p>
        </motion.div>
      )}

      {/* {fileName && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 p-4 bg-muted/40 rounded-lg space-y-3"
        >
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">Blur Intensity</label>
            <span className="text-sm font-semibold text-primary">{blurIntensity}/10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={blurIntensity}
            onChange={(e) => setBlurIntensity(Number(e.target.value))}
            className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-muted-foreground/60">
            <span>Light</span>
            <span>Heavy</span>
          </div>
        </motion.div>
      )} */}
    </motion.div>
  )
}
