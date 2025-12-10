"use client"

import { motion } from "framer-motion"
import { Shield } from "lucide-react"

export default function Hero() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="px-4 py-8 md:py-12 border-b border-border/40"
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <Shield className="w-7 h-7 text-primary" />
          <h1 className="text-3xl md:text-4xl font-semibold text-balance text-foreground">Face Blur Privacy Tool</h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="text-muted-foreground text-sm md:text-base text-balance max-w-2xl mx-auto"
        >
          Protect your privacy with one click. Upload your image and blur faces instantly.
        </motion.p>
      </div>
    </motion.header>
  )
}
