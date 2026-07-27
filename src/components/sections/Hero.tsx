"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Church Worship"
          className="h-full w-full object-cover object-center"
        />
        {/* Dark overlay to make text readable, as in the image */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 w-full px-6 flex flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans font-bold w-full text-4xl leading-tight text-white sm:text-5xl md:text-6xl lg:text-[84px] tracking-tight"
        >
          Be the voice of Hope
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="my-6 h-[1px] w-[200px] bg-white/60"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-2xl text-[17px] md:text-[20px] text-white/90 font-normal tracking-wide"
        >
          We are a multicultural family church located in Varsity Lakes, Gold Coast
        </motion.p>
      </div>

      <motion.a
        href="#welcome"
        aria-label="Scroll to next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.2, duration: 0.6 },
          y: { repeat: Infinity, duration: 1.8, ease: "easeInOut" },
        }}
        className="focus-ring absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white hover:text-white/80 transition-colors"
      >
        <ChevronDown size={40} strokeWidth={1} />
      </motion.a>
    </section>
  );
}
