
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "@/lib/config";
import Photo from "./Photo";

const NM = CONFIG.name;

// Cover
const Cover = () => (
  <div className="relative h-full bg-[#33241a] text-white">
    <Photo i={24} className="absolute inset-0 opacity-80" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />

    <h3 className="relative text-center font-serif font-black text-[clamp(2.2rem,8vw,4.6rem)] tracking-wider pt-3">
      VOGUE
    </h3>

    <div className="absolute left-[7%] bottom-[9%] font-serif font-black text-[clamp(1.5rem,5vw,3.2rem)] leading-none">
      BIRTHDAY
      <small className="block mt-1 font-normal italic text-[clamp(.7rem,1.6vw,.95rem)]">
        Special edition · {NM}
      </small>
    </div>
  </div>
);

// Common components
const H = ({ children }) => (
  <h4 className="font-display text-[clamp(1.3rem,3.6vw,2.4rem)] leading-[1.05] tracking-wide mb-2">
    {children}
  </h4>
);

const Q = ({ children, className = "" }) => (
  <p className={`font-serif italic text-[clamp(.7rem,1.5vw,.95rem)] leading-relaxed my-2 ${className}`}>
    {children}
  </p>
);

const Pg = ({ tone = "bg-white", pad = true, children }) => (
  <div className={`relative overflow-hidden font-serif h-full ${tone} ${pad ? "p-[5%]" : ""}`}>
    {children}
  </div>
);

// 12 things about her
const traits = [
  ["Mesmerizing eyes", "A look that never goes unnoticed"],
  ["Sweetest smile", "Instantly brightens the room"],
  ["Graceful dancer", "Moves with effortless elegance"],
  ["Traditional charm", "An absolute beauty in a saree"],
  ["Silver jhumkas", "The perfect little detail"],
  ["Nose ring glow", "A tiny sparkle, big charm"],
  ["Cute giggles", "An infectious kind of laughter"],
  ["Purest soul", "Always caring and genuine"],
  ["Thoughtful nature", "A kindness worth appreciating"],
  ["Infectious laughter", "The kind that makes everyone smile"],
  [`${CONFIG.age} & extraordinary`, "Another year of being remarkable"],
  ["Simply one of a kind", "A rare combination of grace and charm"]
];

// Table of contents
// Page number, title, description
const toc = [
  ["04", "The Editorial Gallery", "moments and fashion snapshots"],
  ["05", `A Few Things About ${NM}`, "little details that make you, you"],
  ["07", "12 Reasons You're Quite Something", "the qualities that make you stand out"],
  ["07", "5 Things I Secretly Admire", "some compliments you deserve to hear"],
  ["09", "One for the Memory Books", "a moment worth remembering"],
  ["11", "A Heart Full of Moments", "a celebration of your beautiful memories"],
  ["13", "The Unfiltered Edition", "candid smiles, laughter and a little madness"],
  ["15", "A Note of Appreciation", "a few words from a gentleman who values your friendship"],
  ["17", "The Birthday Finale", "one last page for your special day"]
];

const small = "text-[clamp(.48rem,1vw,.66rem)] font-bold leading-tight";

// Magazine pages
const pages = [
  // Spread 1: Cover
  [
    <Cover />,

    <Pg tone="bg-[#171512] text-[#f1e6c9]">
      <H>Happy Birthday<br />{NM}</H>
      <Q>
        Here's to more laughter, spontaneous plans and memories worth keeping.
      </Q>
      <Photo i={32} className="h-[45%] mt-[6%]" />
    </Pg>
  ],

  // Spread 2: Contents and editorial gallery
  [
    <Pg tone="bg-[#efe8d9]">
      <H>Table of contents</H>

      {toc.map((t, i) => (
        <div
          key={i}
          className="py-1.5 border-b border-black/10 font-serif font-bold text-[clamp(.5rem,1.2vw,.72rem)]"
        >
          {t[0]} &nbsp;{t[1]}
          <i className="block font-sans font-normal not-italic text-muted">
            {t[2]}
          </i>
        </div>
      ))}
    </Pg>,

    <Pg pad={false}>
      <div className="grid grid-cols-2 auto-rows-fr gap-[3px] h-full">
        {[2, 3, 4, 5, 6, 7, 8, 1].map(i => (
          <Photo key={i} i={i} />
        ))}
      </div>
    </Pg>
  ],

  // Spread 3: Things about her
  [
    <Pg>
      <span className="text-[.55rem] tracking-[.2em] text-muted font-sans">
        CHAPTER 01
      </span>

      <H>Things about<br />{NM}</H>

      <Photo i={12} className="float-left w-[48%] h-[54%] mt-[4%]" />

      <Q className="ml-[52%] mt-[14%]">
        Somehow, your energy turns ordinary moments into stories worth remembering.
      </Q>
    </Pg>,

    <Pg>
      <div className={`grid grid-cols-2 gap-x-4 gap-y-2 w-[68%] font-sans ${small}`}>
        {traits.map((t, i) => (
          <div key={i}>
            {String(i + 1).padStart(2, "0")} {t[0].toUpperCase()}
            <i className="block font-normal not-italic text-muted">
              {t[1]}
            </i>
          </div>
        ))}
      </div>

      <div className="absolute right-[4%] top-[5%] bottom-[5%] w-1/4 grid gap-1">
        {[2, 3, 4, 5, 6, 7].map(i => (
          <Photo key={i} i={i} />
        ))}
      </div>
    </Pg>
  ],

  // Spread 4: Five things I admire
  [
    <Pg tone="bg-[#efe8d9]">
      <H>5 things I secretly<br />admire about you</H>

      <Q>
        Not that I'll ever admit all of these to your face.
      </Q>

      {[
        "Your cute little smile",
        "Your random bakbak",
        "Your never-ending drama",
        "Your caring nature",
        "Your cutie ghussa"
      ].map((t, i) => (
        <div key={i} className={`mt-2 font-sans ${small}`}>
          {i + 1}. {t}
          <i className="block font-normal not-italic text-muted">
            Don't let this get to your head, okay?
          </i>
        </div>
      ))}
    </Pg>,

    <Pg pad={false}>
      <Photo i={30} className="h-full" />
    </Pg>
  ],

  // Spread 5: Favourite memory
  [
    <Pg tone="bg-[#171512] text-[#f1e6c9]">
      <H>Favourite<br />memory of us</H>

      <div className="w-3/5 aspect-[3/4] mx-auto mt-4 p-2 rounded-2xl bg-[#262320] shadow-2xl">
        <Photo i={34} className="h-[56%] rounded-lg" />
        <p className="text-center text-white text-xs tracking-[.3em] mt-3 font-sans">
          ◀ ❚❚ ▶
        </p>
      </div>
    </Pg>,

    <Pg>
      <Q>
        Some moments are simple, some are special, and some just stay with you.
      </Q>
      <Photo i={31} className="h-[140%] mt-[6%]" />
    </Pg>
  ],

  // Spread 6: Tribute and photo heart
  [
    <Pg tone="bg-[#fbe5ec]">
      <span className="text-[.55rem] tracking-[.2em] text-muted font-sans">
        A TRIBUTE TO YOU
      </span>

      <H>Some people are<br />simply unforgettable</H>

      <Q>
        {NM}, your kindness, grace, laughter and all the little things that make you who you are deserve to be celebrated. Never lose that beautiful spark.
      </Q>
    </Pg>,

    <Pg tone="bg-[#fbe5ec]" pad={false}>
      <div className="absolute inset-[6%] grid grid-cols-6 grid-rows-5 gap-[3px] heart-mask">
        {Array.from({ length: 30 }, (_, i) => (
          <Photo key={i} i={i} />
        ))}
      </div>
    </Pg>
  ],

  // Spread 7: Photo dump
  [
    <Pg tone="bg-[#efe8d9]">
      <H>Photo dump</H>

      <Q>
        Spontaneous laughs, smiles and film rolls.
      </Q>

      <div className="grid grid-cols-2 gap-[3px] h-[66%]">
        {[26, 27, 17, 29].map(i => (
          <Photo key={i} i={i} />
        ))}
      </div>
    </Pg>,

    <Pg>
      {[3, 23].map((i, k) => (
        <Photo
          key={i}
          i={i}
          className={`h-[42%] w-[78%] border-[7px] border-white shadow-xl ${
            k ? "mt-[6%] ml-[18%] rotate-3" : "-rotate-3"
          }`}
        />
      ))}
    </Pg>
  ],

  // Spread 8: Appreciation note
  [
    <Pg>
      <H>A note<br />of appreciation</H>

      <Q className="not-italic">
        Dear {NM},<br /><br />
        Some people just make life a little brighter, and you're one of them.
        Thank you for the endless laughs, random bakbak, silly moments and wonderful memories.<br /><br />
        Keep that beautiful smile, your confidence and your adorable little drama.
        Never stop being the wonderful person you are. You deserve nothing but the best.
      </Q>

      <p className="font-hand text-3xl mt-3">
        {CONFIG.from}
      </p>
    </Pg>,

    <Pg tone="bg-[#171512]">
      <div className="bg-black p-1.5 -rotate-3 grid gap-2.5 px-5">
        {[2, 5, 7].map(i => (
          <Photo key={i} i={i} className="aspect-[3/2] rounded-sm" />
        ))}
      </div>
    </Pg>
  ],

  // Spread 9: Birthday finale
  [
    <Pg tone="bg-[#171512] text-[#f1e6c9]">
      <H>Happy Birthday<br />{NM}</H>

      <Q>
        Here's to another year of being wonderfully, unapologetically you.
      </Q>

      <Photo i={1} className="h-[56%] mt-[6%]" />
    </Pg>,

    <Cover />
  ]
];

// Main Magazine
export default function Magazine() {
  const [cur, setCur] = useState(0);
  const [auto, setAuto] = useState(false);
  const [port, setPort] = useState(false);
  const [dir, setDir] = useState(1);

  const go = d => {
    setDir(d);
    setCur(c => (c + d + pages.length) % pages.length);
  };

  useEffect(() => {
    if (!auto) return;

    const t = setInterval(() => go(1), 4200);

    return () => clearInterval(t);
  }, [auto]);

  useEffect(() => {
    const k = e => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };

    addEventListener("keydown", k);

    return () => removeEventListener("keydown", k);
  }, []);

  const pill =
    "rounded-full bg-ink text-white text-[.64rem] font-bold tracking-wider uppercase px-4 py-1.5 hover:bg-[#3a3226] transition";

  return (
    <section
      aria-label="Birthday magazine"
      className="py-20 pb-28 text-center bg-cream dots"
    >
      <div className="flex justify-between items-center flex-wrap gap-2 max-w-[960px] mx-auto px-4 mb-3">
        <span className="text-[.62rem] tracking-[.18em] uppercase text-gold font-semibold">
          Landscape editorial
        </span>

        <div className="flex gap-2">
          <button
            className={`${pill} ${auto ? "!bg-gold !text-ink" : ""}`}
            onClick={() => setAuto(!auto)}
          >
            {auto ? "❚❚ Pause" : "▶ Auto flip"}
          </button>

          <button
            className={pill}
            onClick={() => setPort(!port)}
          >
            Rotate ({port ? "9:16" : "16:9"})
          </button>
        </div>
      </div>

      <div className="max-w-[960px] mx-auto px-4 [perspective:2200px]">
        <div
          className={`relative mx-auto bg-white shadow-soft text-left overflow-hidden grid ${
            port
              ? "max-w-[430px] aspect-[3/4.4] grid-cols-1"
              : "aspect-video grid-cols-2"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {pages[cur].map((p, k) => (
              <motion.div
                key={`${cur}-${k}-${port}`}
                className="h-full"
                style={{ originX: k ? 0 : 1 }}
                initial={{
                  rotateY: k
                    ? (dir > 0 ? -70 : 0)
                    : (dir > 0 ? 0 : 70),
                  opacity: 0
                }}
                animate={{
                  rotateY: 0,
                  opacity: 1
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15 }
                }}
                transition={{
                  duration: 0.55,
                  ease: [0.6, 0.05, 0.25, 1]
                }}
              >
                {p}
              </motion.div>
            ))}
          </AnimatePresence>

          {!port && (
            <div className="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/20 to-transparent" />
          )}
        </div>
      </div>

      <div
        className="inline-flex items-center gap-3.5 mt-6 px-3.5 py-2 rounded-full bg-ink text-white text-[.68rem] font-bold tracking-wide"
        role="group"
        aria-label="Magazine navigation"
      >
        <button
          onClick={() => go(-1)}
          className="px-3.5 py-1.5 rounded-full border border-goldsoft/40 text-goldsoft uppercase hover:bg-goldsoft/15"
        >
          ‹ Prev
        </button>

        <span>
          {cur * 2 + 1} - {cur * 2 + 2} / {pages.length * 2}
        </span>

        <button
          onClick={() => go(1)}
          className="px-3.5 py-1.5 rounded-full border border-goldsoft/40 text-goldsoft uppercase hover:bg-goldsoft/15"
        >
          Next ›
        </button>
      </div>
    </section>
  );
}
