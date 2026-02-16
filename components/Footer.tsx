"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, AtSign, Link2 } from "lucide-react";

function Footer() {
  const [hasLoaded, setHasLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // trigger animation on first viewport entry
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasLoaded(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const socialLinks = [
    {
      icon: Mail,
      label: "Email",
      href: "mailto:shraddha4002@gmail.com",
    },
    {
      icon: AtSign,
      label: "Instagram",
      href: "https://www.instagram.com/shrad_.s/",
    },
    {
      icon: Link2,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shraddhasingh12/",
    },
  ];

  return (
    <div
      ref={ref}
      className="relative min-h-svh w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background reveal */}
      <motion.img
        src="/hero-flower.webp"
        alt="Footer Flower"
        className="hidden md:block absolute inset-0 w-full h-full object-fill opacity-20"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={
          hasLoaded
            ? { clipPath: "inset(0 0 0 0)" }
            : { clipPath: "inset(0 0 100% 0)" }
        }
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      <div className="relative z-10 text-center font-display px-4">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl leading-tight text-black mb-12"
        >
          Like what thou see?
          <br />
          Let's conspire
        </motion.h2>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-10"
        >
          {socialLinks.map((link, index) => {
            const Icon = link.icon;

            return (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-black hover:text-gray-400 transition-colors group"
                initial={{ opacity: 0, x: -20 }}
                animate={hasLoaded ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.8 + index * 0.12,
                }}
                whileHover={{ x: 8 }}
              >
                <Icon className="w-7 h-7 group-hover:scale-110 transition-transform" />

                {/* bigger label */}
                <span className="text-xl md:text-2xl font-medium">
                  {link.label}
                </span>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

export default Footer;
