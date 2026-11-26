"use client";
import {useEffect,useState} from "react";
import {motion,AnimatePresence} from "framer-motion";
import {CONFIG} from "@/lib/config";
const colors=["#a63ea8","#e84a4a","#3aa0d8","#4cb86a","#f2b632"];
export default function Intro({onOpen}){
 const [n,setN]=useState(1),[done,setDone]=useState(false),[open,setOpen]=useState(true);
 useEffect(()=>{if(n>=CONFIG.age){const t=setTimeout(()=>setDone(true),600);return()=>clearTimeout(t)}const t=setTimeout(()=>setN(n+1),170);return()=>clearTimeout(t)},[n]);
 return <AnimatePresence>{open&&<motion.div exit={{opacity:0}} transition={{duration:1}} className="fixed inset-0 z-50 grid place-items-center text-center text-white bg-[radial-gradient(120%_90%_at_50%_70%,#4b423b,#0b0a09)] overflow-hidden">
  {Array.from({length:14}).map((_,i)=><motion.div key={i} className="absolute -bottom-44 w-[74px] h-[94px] rounded-[50%_50%_48%_48%]" style={{left:`${i*7.4}%`,background:colors[i%5]}} animate={{y:"-135vh"}} transition={{duration:6+i%4,repeat:Infinity,ease:"linear",delay:-i*.8}}/>)}
  <div className="relative">
   {!done?<div className="font-sans font-extrabold tracking-tighter text-[clamp(8rem,34vw,18rem)] leading-none drop-shadow-2xl" aria-live="polite">{n}</div>
   :<motion.div initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}}>
     <h1 className="font-serif font-black text-[clamp(2.6rem,12vw,6.5rem)] leading-[1.04]">Happy Birthday</h1>
     <p className="font-serif italic text-xl opacity-85 mt-2">{CONFIG.name}</p>
     <button onClick={()=>{setOpen(false);onOpen()}} className="mt-8 rounded-full bg-white text-ink font-extrabold px-7 py-3.5 hover:scale-105 transition">Open your surprise</button>
    </motion.div>}
  </div></motion.div>}</AnimatePresence>;
}
