"use client";

import { motion } from "framer-motion";

export default function HeroOverlay() {
  return (
    <div className="pointer-events-none relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-24 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl"
      >
        The Future is{" "}
        <span className="bg-premium-gradient bg-clip-text text-transparent">Immersive</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="mt-6 max-w-xl text-lg text-gray-400"
      >
        Experience a new dimension of web design. Powered by WebGL, optimized for
        performance, and built for luxury.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="pointer-events-auto mt-10"
      >
        <a
          href="#features"
          className="glass inline-flex rounded-full border border-neon-cyan/30 px-8 py-4 font-medium transition-colors duration-300 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-cyan"
        >
          Explore the experience
        </a>
      </motion.div>
    </div>
  );
}
