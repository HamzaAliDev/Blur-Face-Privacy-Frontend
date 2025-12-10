"use client"

import { useState } from "react";
import { motion } from "framer-motion"
import { Download, RotateCcw, Play, Loader2 } from "lucide-react"
import { Button } from "@radix-ui/themes";
import { cn } from "@/lib/utils"


interface VideoProcessedSectionProps {
  originalVideoUrl: string
  processedVideoUrl: string | null
  isLoading: boolean
  error: string | null
  videoFileName: string
  onBlurClick: (intensity: number) => void
  onReset: () => void
}

export default function VideoProcessedSection({
  originalVideoUrl,
  processedVideoUrl,
  isLoading,
  error,
  videoFileName,
  onBlurClick,
  onReset,
}: VideoProcessedSectionProps) {
  const [downloadedVideo, setDownloadedVideo] = useState<"original" | "processed" | null>(null)
  const [blurIntensity, setBlurIntensity] = useState<number>(5)

  const handleDownloadOriginal = () => {
    const link = document.createElement("a")
    link.href = originalVideoUrl
    link.download = `original-${videoFileName}`
    link.click()
  }

  const handleDownloadProcessed = () => {
    if (processedVideoUrl) {
      const link = document.createElement("a")
      link.href = processedVideoUrl
      link.download = `blurred-${videoFileName}`
      link.click()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Video Processing</h2>
        <p className="text-muted-foreground">{isLoading ? "Processing your video..." : "Compare your results below"}</p>
      </div>

      {/* Video Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Original Video */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="space-y-3"
        >
          <div className="relative rounded-xl overflow-hidden bg-muted/50 border border-border/50 aspect-video flex items-center justify-center">
            <video src={originalVideoUrl} controls className="w-full h-full object-cover" crossOrigin="anonymous" />
            <div className="absolute top-3 left-3 px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded-lg border border-border/50">
              <span className="text-xs font-medium text-foreground">Original</span>
            </div>
          </div>
          <button
            onClick={handleDownloadOriginal}
            className={cn(
              "w-full py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 border cursor-pointer",
              downloadedVideo === "original"
                ? "bg-green-50 text-green-700 border-green-200"
                : "bg-slate-50 text-foreground border-border/60 hover:bg-slate-100",
            )}>
            <Download className="w-4 h-4" />
            Download Original
          </button>
        </motion.div>

        {/* Blurred Video */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="space-y-3"
        >
          <div className="relative rounded-xl overflow-hidden bg-linear-to-br from-primary/10 to-primary/5 border border-border/50 aspect-video flex items-center justify-center">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                <p className="text-sm text-muted-foreground">Processing...</p>
              </div>
            ) : processedVideoUrl ? (
              <>
                <video
                  src={processedVideoUrl}
                  controls
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                />
                <div className="absolute top-3 left-3 px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded-lg border border-border/50">
                  <span className="text-xs font-medium text-foreground">Blurred</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3">
                <Play className="w-8 h-8 text-muted-foreground/50" />
                <p className="text-sm text-muted-foreground">Waiting for processing...</p>
              </div>
            )}
          </div>

          {processedVideoUrl && (
            <button onClick={handleDownloadProcessed}
              className={cn(
                "w-full py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 border cursor-pointer",
                downloadedVideo === "original"
                  ? "bg-green-50 text-green-700 border-green-200"
                  : "bg-slate-50 text-foreground border-border/60 hover:bg-slate-100",
              )}>
              <Download className="w-4 h-4" />
              Download Blurred
            </button>
          )}
        </motion.div>
      </div>

      {/* Blur Intensity Slider */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.35 }}
        className="w-full md:w-2/3 mx-auto"
      >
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
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="flex flex-col md:flex-row gap-3 justify-center"
      >
        
        {!processedVideoUrl && (
          <Button onClick={() => onBlurClick(blurIntensity)} disabled={isLoading} size="3" className="gap-2 bg-primary hover:bg-primary/90">
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Start Processing
              </>
            )}
          </Button>
        )}

        <Button onClick={onReset} variant="outline" size="3" className="gap-2 bg-transparent">
          <RotateCcw className="w-4 h-4" />
          Upload New Video
        </Button>
      </motion.div>

      {/* Error State */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-center"
        >
          <p className="text-sm text-destructive font-medium">{error}</p>
        </motion.div>
      )}
    </motion.div>
  )
}
