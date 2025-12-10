"use client"

import { motion } from "framer-motion"
import { ImageIcon, Video } from "lucide-react"

interface ModeSwitcherProps {
  mode: "image" | "video"
  onChange: (mode: "image" | "video") => void
}

export default function ModeSwitcher({ mode, onChange }: ModeSwitcherProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-center gap-2 bg-muted/30 p-1 rounded-lg border border-border/50 w-fit mx-auto mb-8"
    >
      <button
        onClick={() => onChange("image")}
        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200 ${
          mode === "image" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <ImageIcon className="w-4 h-4" />
        <span className="text-sm font-medium">Image</span>
      </button>

      <button
        onClick={() => onChange("video")}
        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200 ${
          mode === "video" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <Video className="w-4 h-4" />
        <span className="text-sm font-medium">Video</span>
      </button>
    </motion.div>
  )
}
