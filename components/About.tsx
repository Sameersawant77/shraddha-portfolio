"use client";

import Image from "next/image";
import Letter3DSwap from "@/components/fancy/letter-3d-swap";

function About() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:justify-between items-center gap-16">

        {/* Profile Image */}
        <div className="flex-shrink-0 relative w-64 h-64">
          <Image
            src="/profile.png"
            alt="Shraddha Singh profile photo"
            fill
            sizes="256px"
            className="rounded-full object-cover shadow-2xl ring-4 ring-white"
          />
        </div>

        {/* Text */}
        <div className="flex-1">
          
          {/* Animated Heading */}
          <Letter3DSwap
            mainClassName="text-5xl md:text-6xl font-display text-slate-900 mb-6 leading-tight"
            frontFaceClassName="text-slate-900"
            secondFaceClassName="text-slate-900"
            rotateDirection="top"
            staggerDuration={0.03}
            staggerFrom="first"
            transition={{ type: "spring", damping: 25, stiffness: 160 }}
          >
            Hi there!!
          </Letter3DSwap>

          <p className="text-xl leading-relaxed">
            I'm Shraddha Singh, a Bachelor of Design student based in Kolkata. 
            I specialise in illustration and graphic design. I enjoy challenging 
            myself in new environments to develop and enhance my skills while 
            gaining experience across different creative areas.
          </p>

        </div>
      </div>
    </section>
  );
}

export default About;
