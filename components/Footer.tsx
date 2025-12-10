"use client"

import { motion } from "framer-motion"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.4 }}
      className="border-t border-border/40 mt-16 md:mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 text-center">
        <p className="text-sm text-muted-foreground">
          Made by <span className="text-primary font-medium">Ali Hamza</span>
        </p>
        <p className="text-xs text-muted-foreground/60 mt-2">
          © {currentYear} Face Blur Privacy Tool. All rights reserved.
        </p>
      </div>
    </motion.footer>
  )
}
