"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Download, RotateCcw, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProcessedImageSectionProps {
  originalImage: string
  processedImage: string | null
  isLoading: boolean
  error: string | null
  onBlurClick: () => void
  onReset: () => void
}

export default function ProcessedImageSection({
  originalImage,
  processedImage,
  isLoading,
  error,
  onBlurClick,
  onReset,
}: ProcessedImageSectionProps) {
  const [downloadedImage, setDownloadedImage] = useState<"original" | "processed" | null>(null)
  const [sliderPosition, setSliderPosition] = useState(50)

  const handleDownload = (image: string, type: "original" | "processed") => {
    const link = document.createElement("a")
    link.href = image
    link.download = `face-blur-${type}-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setDownloadedImage(type)
    setTimeout(() => setDownloadedImage(null), 2000)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="space-y-6">
      {/* Modern Side-by-Side Comparison Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="bg-card border border-border/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
      >
        {/* Header with Title and Stats */}
        <div className="px-6 py-5 border-b border-border/40 bg-linear-to-r from-background to-background/80">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Results</h2>
              <p className="text-sm text-muted-foreground mt-1">Compare original and blurred images</p>
            </div>
            {processedImage && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="px-3 py-1 bg-green-50 border border-green-200 rounded-full text-xs font-medium text-green-700"
              >
                ✓ Complete
              </motion.div>
            )}
          </div>
        </div>

        {/* Main Comparison Area */}
        <div className="p-8 bg-background">
          {isLoading ? (
            // Loading State
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="flex flex-col items-center justify-center py-24 gap-4"
            >
              <Loader2 className="w-10 h-10 text-primary" />
              <p className="text-sm text-muted-foreground">Processing your image...</p>
              <p className="text-xs text-muted-foreground/70">This may take a few seconds</p>
            </motion.div>
          ) : !processedImage ? (
            // Initial State - Blur Button
            <div className="flex flex-col items-center justify-center py-24 gap-6">
              <div className="text-center space-y-3">
                <p className="text-muted-foreground">Ready to blur faces?</p>
                <p className="text-sm text-muted-foreground/70">Click the button below to process your image</p>
              </div>
              <button
                onClick={onBlurClick}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Blur Faces Now
              </button>
            </div>
          ) : (
            // Comparison Layout - Grid with both images
            <div className="space-y-6">
              {/* Side-by-Side Image Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Original Image */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">Original</h3>
                    <span className="text-xs px-2 py-1 bg-slate-100 text-slate-700 rounded-md">Before</span>
                  </div>
                  <div className="relative overflow-hidden rounded-xl border border-border/60 bg-slate-50 aspect-square flex items-center justify-center hover:border-border/80 transition-colors duration-300">
                    <img
                      src={originalImage || "/placeholder.svg"}
                      alt="Original"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={() => handleDownload(originalImage, "original")}
                    className={cn(
                      "w-full py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 border cursor-pointer",
                      downloadedImage === "original"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-slate-50 text-foreground border-border/60 hover:bg-slate-100",
                    )}
                  >
                    <Download className="w-4 h-4" />
                    {downloadedImage === "original" ? "Downloaded!" : "Download"}
                  </button>
                </motion.div>

                {/* Processed/Blurred Image */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">Blurred</h3>
                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-md">After</span>
                  </div>
                  <div className="relative overflow-hidden rounded-xl border border-border/60 bg-blue-50 aspect-square flex items-center justify-center hover:border-border/80 transition-colors duration-300">
                    <motion.img
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      src={processedImage}
                      alt="Processed"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={() => handleDownload(processedImage, "processed")}
                    className={cn(
                      "w-full py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 border cursor-pointer",
                      downloadedImage === "processed"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-blue-50 text-foreground border-border/60 hover:bg-blue-100",
                    )}
                  >
                    <Download className="w-4 h-4" />
                    {downloadedImage === "processed" ? "Downloaded!" : "Download"}
                  </button>
                </motion.div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={onReset}
                  className="flex-1 px-4 py-3 bg-secondary text-foreground rounded-xl font-medium hover:bg-secondary/80 transition-colors duration-200 flex items-center justify-center gap-2 border border-border/60 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Start Over
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-medium"
        >
          Error: {error}
        </motion.div>
      )}
    </motion.div>
  )
}
