
"use client";

import { useEffect, useState } from "react";

export default function Player({ audio }) {
  const [on, setOn] = useState(false);
  const [p, setP] = useState(0);
  const [msg, setMsg] = useState("Tap play");

  useEffect(() => {
    const a = audio.current;
    if (!a) return;

    const h = {
      play: () => {
        setOn(true);
        setMsg("Now playing");
      },
      pause: () => {
        setOn(false);
        setMsg("Tap play");
      },
      timeupdate: () => {
        setP((a.currentTime / (a.duration || 1)) * 100);
      },
      ended: () => {
        setOn(false);
        setP(0);
        setMsg("Tap play");
      },
      error: () => setMsg("Check your audio file"),
    };

    Object.entries(h).forEach(([k, f]) =>
      a.addEventListener(k, f)
    );

    return () =>
      Object.entries(h).forEach(([k, f]) =>
        a.removeEventListener(k, f)
      );
  }, [audio]);

  return (
    <div
      role="group"
      aria-label="Music player"
      className="fixed left-1/2 -translate-x-1/2
      bottom-[calc(16px+env(safe-area-inset-bottom))]
      z-[60] w-[min(92vw,350px)]
      flex items-center gap-3 px-3 py-2.5
      rounded-2xl bg-[#12100e]/90 backdrop-blur-xl
      text-white shadow-2xl border border-white/10"
    >
      {/* Album cover */}
      <div className="w-11 h-11 shrink-0 overflow-hidden rounded-xl">
        <img
          src="/photos/3.jpeg"
          alt="Song cover"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Song details */}
      <div className="flex-1 min-w-0">
        <b className="block text-sm leading-tight truncate">
          Unn Dino ki baat
        </b>

        <small className="block text-[.68rem] opacity-65">
          {msg}
        </small>

        {/* Progress bar */}
        <div className="h-[3px] rounded bg-white/20 mt-1.5 overflow-hidden">
          <i
            className="block h-full bg-white"
            style={{ width: `${p}%` }}
          />
        </div>
      </div>

      {/* Play / Pause */}
      <button
        aria-label={on ? "Pause" : "Play"}
        onClick={() => {
          const a = audio.current;
          if (!a) return;

          if (a.paused) {
            a.play().catch(() =>
              setMsg("Unable to play audio")
            );
          } else {
            a.pause();
          }
        }}
        className="w-[38px] h-[38px] rounded-full
        bg-white text-black text-xs shrink-0
        flex items-center justify-center"
      >
        {on ? "❚❚" : "▶"}
      </button>
    </div>
  );
}
