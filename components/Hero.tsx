"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

function Hero() {
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    setHasLoaded(true);
  }, []);

  return (
    <div className="relative min-h-svh w-full overflow-hidden flex items-center justify-center">
      <motion.img
        src="/hero-flower.webp"
        alt="Hero Flower"
        className="absolute inset-0 w-full h-full object-fll"
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={
          hasLoaded
            ? { clipPath: "inset(0% 0 0 0)" }
            : { clipPath: "inset(100% 0 0 0)" }
        }
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      <div className="relative z-10 text-center font-display px-4 -translate-y-10 md:-translate-y-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl leading-tight"
        >
          Portfolio
        </motion.h1>
      </div>
    </div>
  );
}

export default Hero;
