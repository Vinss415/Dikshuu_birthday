"use client";
import {motion} from "framer-motion";
import {CONFIG} from "@/lib/config";
import Photo from "./Photo";
export default function Board(){
 return <section aria-label="Polaroid board" className="relative min-h-[135vh] overflow-hidden bg-board grid-bg">
  {CONFIG.captions.map((c,i)=><motion.figure key={i} drag dragMomentum={false} whileDrag={{scale:1.05,zIndex:20,cursor:"grabbing"}} className="absolute m-0 w-[min(40vw,200px)] p-[9px] pb-[38px] bg-white shadow-xl cursor-grab touch-none select-none"
   style={{left:`${6+(i%2)*46}%`,top:60+Math.floor(i/2)*190+(i%2)*44,rotate:(i*37%14)-7}}>
   <Photo i={i} className="aspect-[3/4]"/><figcaption className="absolute inset-x-0 bottom-2 text-center font-hand text-xl">{c}</figcaption>
   <span className="absolute -top-3.5 -right-2.5 text-3xl text-rose drop-shadow">♥</span></motion.figure>)}
  {[[26,30],[55,52],[78,22]].map(([x,y],i)=><motion.span key={i} className="absolute text-2xl pointer-events-none" style={{left:x+"%",top:y+"%"}} animate={{x:16,y:-20,rotate:12}} transition={{duration:5,repeat:Infinity,repeatType:"reverse",delay:-i*1.4}}>🦋</motion.span>)}
 </section>;
}
