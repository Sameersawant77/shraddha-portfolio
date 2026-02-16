"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";

function SpotlightImage({ src, alt, fullWidth = false }: any) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [canHover, setCanHover] = useState(false);

  // detect hover-capable devices (disable on mobile)
  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  useEffect(() => {
    if (!canHover) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const el = containerRef.current;
    if (!el) return;

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseenter", () => setIsHovering(true));
    el.addEventListener("mouseleave", () => setIsHovering(false));

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
    };
  }, [canHover]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[100vh] overflow-hidden shadow-2xl ${
        canHover ? "cursor-none" : ""
      } ${fullWidth ? "" : "rounded-2xl"}`}
    >
      <Image src={src} alt={alt} fill className="w-full h-full object-fill" />

      {/* overlay — disabled on mobile */}
      {canHover && (
        <div
          className="absolute inset-0 bg-white transition-opacity duration-300 pointer-events-none"
          style={{
            opacity: isHovering ? 0 : 0.7,
            backgroundImage: isHovering
              ? `radial-gradient(circle 90px at ${position.x}px ${position.y}px, transparent 0%, rgba(255,255,255,0.7) 100%)`
              : "none",
            backgroundColor: isHovering
              ? "transparent"
              : "rgba(255,255,255,0.7)",
          }}
        />
      )}

      {/* spotlight ring */}
      {canHover && isHovering && (
        <div
          className="absolute pointer-events-none"
          style={{
            left: position.x,
            top: position.y,
            width: 180,
            height: 180,
            transform: "translate(-50%, -50%)",
            border: "2px solid rgba(255,255,255,0.35)",
            borderRadius: "50%",
          }}
        />
      )}
    </div>
  );
}

export default function Spotlight() {
  return (
    <section className="w-full">
        <h2 className="text-4xl text-center font-bold text-gray-900 py-8">Festival Design</h2>
        <SpotlightImage
          src="/5.png"
          alt="Spotlight showcase"
        />

        <SpotlightImage
          src="/6.png"
          alt="Spotlight showcase two"
        />

    </section>
  );
}
