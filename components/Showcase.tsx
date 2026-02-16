"use client";

import Image from "next/image";
import { Tooltip } from "@/components/ui/tooltip-card";
import { useEffect, useState } from "react";

export default function Showcase() {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  const items = [
    {
      title: "Project One",
      description: "It started off after taking inspiration from a chinese painting I found on Pinterest. The concept was to show a lady enjoying her time alone. How can I do that dawned on as I kept working on it.",
      image: "/1.png",
    },
    {
      title: "Project Two",
      description: "This Started out as a sketch of a dragon in my sketchbook. Then went on to add the girl. What if I make it as if the dragon is her pet? When I thought I was done with this, why not add a few strings? It made the illustration have a story which I didn't plan on in the beginning.",
      image: "/3.png",
    },
    {
      title: "Project Three",
      description: "It was my friend's birthday. He once mentioned that he wanted to be a florist in Paris. It was one a stupid yet one of the unique things I had ever heard. I had to honour that resulted in this illustration which I got printed and now it adorns my friend's room.",
      image: "/4.png",
    },
    {
      title: "Project Four",
      description: "Love of most Kolkatans is a good cup of 'chai' or tea. The local tea shops often turn into small social hubs as people have 'adda'. This adda can range from in depth political debates to sport event analysis to tales of personal adventures. The final illustration consists of a cup of tea with the hot vapours coming out of it forming into the tales of Kolkata. The elements mentioned before each represent a beautiful aspect of the city",
      image: "/2.png",
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-4xl text-center font-bold text-gray-900 pb-8">
          Illustrations
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {items.map((item, i) => {
            const card = (
              <div className="group rounded-xl border border-black p-4 transition duration-200 md:hover:shadow-xl md:hover:-translate-y-1">
                <div className="relative w-full aspect-[3/4] overflow-hidden rounded-lg">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover md:transition-transform md:duration-500 md:group-hover:scale-105"
                  />
                </div>
              </div>
            );

            // ✅ Desktop → Tooltip
            if (canHover) {
              return (
                <Tooltip
                  key={i}
                  containerClassName="block cursor-pointer"
                  content={
                    <div className="max-w-xs">
                      <p className="text-sm text-neutral-600">
                        {item.description}
                      </p>
                    </div>
                  }
                >
                  {card}
                </Tooltip>
              );
            }

            // ✅ Mobile → No tooltip
            return (
              <div key={i}>
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
