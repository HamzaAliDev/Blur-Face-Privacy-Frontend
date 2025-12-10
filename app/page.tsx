"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Hero from "@/components/Hero"
import UploadCard from "@/components/UploadCard"
import ProcessedImageSection from "@/components/ProcessedImageSection"
import VideoUploadCard from "@/components/VideoUploadCard"
import VideoProcessedSection from "@/components/VideoProcessedSection"
import ModeSwitcher from "@/components/ModeSwitcher"
import Footer from "@/components/Footer"

export default function Home() {
  const [mode, setMode] = useState<"image" | "video">("image")

  // Image state
  const [originalImage, setOriginalImage] = useState<string | null>(null)
  const [processedImage, setProcessedImage] = useState<string | null>(null)
  const [imageBlurIntensity, setImageBlurIntensity] = useState(5)

  // Video state
  const [originalVideo, setOriginalVideo] = useState<string | null>(null)
  const [processedVideo, setProcessedVideo] = useState<string | null>(null)
  const [videoFileName, setVideoFileName] = useState<string>("")
  const [videoBlurIntensity, setVideoBlurIntensity] = useState(5)

  // Common state
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleBlurImageFaces = async () => {
    if (!originalImage) return

    setIsLoading(true)
    setError(null)

    try {

      // Convert Base64 → Blob
      const base64Response = await fetch(originalImage);
      const blob = await base64Response.blob();

      const file = new File([blob], "upload.jpg", { type: blob.type });

      const formData = new FormData();
      formData.append("file", file);

      // console.log("file",file)
      // console.log("Blur", imageBlurIntensity)

      const res = await fetch(
        `http://localhost:8000/upload?intensity=${imageBlurIntensity}`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      console.log("API RESPONSE:", data);

      const processedUrl = "http://localhost:8000" + data.processed_image;

      setProcessedImage(processedUrl)
      setIsLoading(false)
      // }
      // img.src = originalImage
    } catch (err) {
      setError("Failed to process image. Please try again.")
      setIsLoading(false)
      console.error("Blur error:", err)
    }
  }

  const handleBlurVideoFaces = async (intensity?: number) => {
    if (!originalVideo) return

    setIsLoading(true)
    setError(null)

    try {
      // Convert Base64 → Blob
      const base64Response = await fetch(originalVideo);
      const blob = await base64Response.blob();

      const file = new File([blob], videoFileName || "video.mp4", { type: blob.type });

      const formData = new FormData();
      formData.append("file", file);

      const useIntensity = typeof intensity === "number" ? intensity : videoBlurIntensity

      console.log("Sending Video:", file);
      console.log("Intensity:", useIntensity);

      // 🔥 REAL API CALL
      const res = await fetch(
        `http://localhost:8000/upload-video?intensity=${useIntensity}`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!res.ok) throw new Error("Video processing failed");

      const data = await res.json();
      console.log("VIDEO API RESPONSE:", data);

      // Example: /videos/processed_abc123.mp4
      const processedUrl = "http://localhost:8000" + data.processed_video;

      setProcessedVideo(processedUrl);
      setIsLoading(false);

    } catch (err) {
      console.error("Video blur error:", err);
      setError("Failed to process video. Please try again.");
      setIsLoading(false);
    }
  }

  const handleImageSelect = (imageData: string, blurIntensity: number) => {
    setOriginalImage(imageData)
    setProcessedImage(null)
    setImageBlurIntensity(blurIntensity)
    setError(null)
  }

  const handleVideoSelect = (videoData: string, fileName: string, blurIntensity: number) => {
    setOriginalVideo(videoData)
    setProcessedVideo(null)
    setVideoFileName(fileName)
    setVideoBlurIntensity(blurIntensity)
    setError(null)
  }

  const handleReset = () => {
    if (mode === "image") {
      setOriginalImage(null)
      setProcessedImage(null)
      setImageBlurIntensity(5)
    } else {
      setOriginalVideo(null)
      setProcessedVideo(null)
      setVideoFileName("")
      setVideoBlurIntensity(5)
    }
    setError(null)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background text-foreground flex flex-col"
    >
      <Hero />

      <main className="flex-1 flex items-center justify-center px-4 py-12 md:py-20">
        <div className="w-full max-w-6xl">
          <ModeSwitcher mode={mode} onChange={setMode} />

          {/* Image Mode */}
          {mode === "image" && (
            <>
              {!originalImage ? (
                <UploadCard onImageSelect={handleImageSelect} />
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <ProcessedImageSection
                    originalImage={originalImage}
                    processedImage={processedImage}
                    isLoading={isLoading}
                    error={error}
                    onBlurClick={handleBlurImageFaces}
                    onReset={handleReset}
                  />
                </motion.div>
              )}
            </>
          )}

          {/* Video Mode */}
          {mode === "video" && (
            <>
              {!originalVideo ? (
                <VideoUploadCard onVideoSelect={handleVideoSelect} />
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <VideoProcessedSection
                    originalVideoUrl={originalVideo}
                    processedVideoUrl={processedVideo}
                    isLoading={isLoading}
                    error={error}
                    videoFileName={videoFileName}
                    onBlurClick={handleBlurVideoFaces}
                    onReset={handleReset}
                  />
                </motion.div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </motion.div>
  )
}
