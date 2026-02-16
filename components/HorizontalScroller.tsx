"use client";

import { useLayoutEffect, useRef, useState, ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

interface HorizontalScrollerProps {
  children?: ReactNode;
  top?: number;
}

function HorizontalScroller({ children, top = 0 }: HorizontalScrollerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sizerRef = useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);

  useLayoutEffect(() => {
    if (!scrollRef.current || !sizerRef.current) return;

    setScrollRange(scrollRef.current.scrollWidth);

    const onResize = (entries: ResizeObserverEntry[]) => {
      for (let entry of entries) {
        setContentWidth(entry.contentRect.width);
        if (scrollRef.current) {
          setScrollRange(scrollRef.current.scrollWidth);
        }
      }
    };

    const onStyleChange = () => {
      if (scrollRef.current) {
        setScrollRange(scrollRef.current.scrollWidth);
      }
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(sizerRef.current);

    const mutationObserver = new MutationObserver(onStyleChange);
    mutationObserver.observe(scrollRef.current, {
      attributes: true,
      attributeFilter: ["style"],
    });

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  const transform = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -scrollRange + contentWidth],
  );
  const physics = { damping: 60, mass: 1, stiffness: 500 };
  const spring = useSpring(transform, physics);

  return (
    <div ref={containerRef} className="w-full">
      <div style={{ position: "sticky", top }}>
        <div style={{ overflow: "hidden" }}>
          <motion.div
            ref={scrollRef}
            style={{ x: spring }}
            className="flex gap-4"
          >
            {children}
          </motion.div>
        </div>
      </div>
      <div
        ref={sizerRef}
        aria-hidden="true"
        style={{ width: "100%", height: scrollRange }}
      />
    </div>
  );
}

export default function HorizontalScroll() {
  const images = [
    "./7.png",
    "./8.png",
    "./9.png",
    "./10.png",
    "./11.png",
    "./12.png",
    "./13.png",
    "./14.png",
    "./15.png",
    "./16.png",
    "./17.png",
    "./18.png",
    "./19.png",
    "./20.png",
  ];
  return (
    <section className="py-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-4xl font-bold text-gray-900">Gallery</h2>
        <p className="mt-2 text-lg text-gray-600">
          Scroll down to view more
        </p>
      </div>
      <HorizontalScroller top={100}>
        {images.map((src, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-96 h-116 rounded-xl overflow-hidden shadow-xl"
          >
            <img
              src={src}
              alt={`Gallery ${i + 1}`}
              className="w-full h-full object-fill"
              draggable="false"
            />
          </div>
        ))}
      </HorizontalScroller>
    </section>
  );
}
