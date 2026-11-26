
"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring
} from "framer-motion";
import Photo from "./Photo";

// Change only the i values to select your photos.
// These work exactly like <Photo i={24} /> in Magazine.jsx.

const TILES = [
  {
    i: 5,
    zoom: 4,
    box: "w-[25vw] h-[25vh]"
  },
  {
    i: 11,
    zoom: 5,
    box: "w-[35vw] h-[30vh] -top-[30vh] left-[5vw]"
  },
  {
    i: 34,
    zoom: 6,
    box: "w-[20vw] h-[45vh] -top-[10vh] -left-[25vw]"
  },
  {
    i: 3,
    zoom: 5,
    box: "w-[25vw] h-[25vh] left-[27.5vw]"
  },
  {
    i: 33,
    zoom: 6,
    box: "w-[20vw] h-[25vh] top-[27.5vh] left-[5vw]"
  },
  {
    i: 35,
    zoom: 8,
    box: "w-[30vw] h-[25vh] top-[27.5vh] -left-[22.5vw]"
  },
  {
    i: 15,
    zoom: 9,
    box: "w-[15vw] h-[15vh] top-[22.5vh] left-[25vw]"
  }
];

// Individual animated photo layer
function Layer({ tile, p }) {
  const scale = useTransform(
    p,
    [0, 1],
    [tile.zoom, 1]
  );

  return (
    <motion.div
      style={{ scale }}
      className="absolute inset-0 grid place-items-center"
    >
      <div className={`relative ${tile.box}`}>
        <Photo
          i={tile.i}
          className="w-full h-full rounded-md shadow-2xl"
        />
      </div>
    </motion.div>
  );
}

// Main Zoom Gallery
export default function ZoomGallery() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const p = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4
  });

  const label = useTransform(
    p,
    [0.75, 1],
    [0, 1]
  );

  return (
    <section
      ref={ref}
      aria-label="Photo gallery"
      className="relative h-[260vh] bg-[#0e0d0c]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* Photo tiles */}
        {TILES.map((tile) => (
          <Layer
            key={tile.i}
            tile={tile}
            p={p}
          />
        ))}

        {/* Memories heading */}
        <motion.div
          style={{ opacity: label }}
          className="absolute inset-x-0 bottom-[7vh] text-center pointer-events-none"
        >
          <span className="text-[.65rem] tracking-[.2em] uppercase text-goldsoft">
            Memories
          </span>

          <p className="font-display text-white text-4xl sm:text-5xl mt-1">
            Every moment with you
          </p>
        </motion.div>

      </div>
    </section>
  );
}
