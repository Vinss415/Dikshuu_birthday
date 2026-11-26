"use client";
import {motion,useReducedMotion} from "framer-motion";
import {CONFIG} from "@/lib/config";
import Photo from "./Photo";

const COUNT=16, ORBIT=48;                 // tiles on the ring, seconds per full turn
const ring=Array.from({length:COUNT},(_,i)=>{const a=i/COUNT*Math.PI*2;return{i,l:42.5+34*Math.cos(a),t:42.5+34*Math.sin(a)}});
const row=Array.from({length:10},(_,i)=>i+4);

export default function Hero(){
 const still=useReducedMotion();
 return <section className="max-w-[1040px] mx-auto px-5 min-h-svh grid content-center gap-10 py-16 md:grid-cols-[1fr_1.15fr] md:items-center">
  <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.9}}>
   <h1 className="text-[clamp(2.6rem,9vw,4.8rem)] leading-none">Happy<b className="block font-extrabold tracking-tight">Birthday</b><em className="block not-italic font-extrabold text-accent">{CONFIG.name}</em></h1>
   <div className="w-14 h-[3px] bg-ink/15 my-6"/><p className="max-w-[32ch] text-muted">{CONFIG.message}</p>
  </motion.div>

  <div className="grid gap-6" aria-hidden>
   {/* circular: the whole ring orbits, each photo counter-rotates so it stays upright-ish */}
   <motion.div className="relative w-[min(86vw,440px)] aspect-square mx-auto" animate={still?{}:{rotate:360}} transition={{duration:ORBIT,repeat:Infinity,ease:"linear"}}>
    {ring.map(t=><div key={t.i} className="absolute w-[15%] aspect-square" style={{left:t.l+"%",top:t.t+"%"}}>
     <motion.div className="w-full h-full" initial={{opacity:0,scale:.5}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{delay:t.i*.05}}>
      <motion.div className="w-full h-full" style={{rotate:t.i*23-40}} animate={still?{}:{rotate:[t.i*23-40,t.i*23-40-360]}} transition={{duration:ORBIT,repeat:Infinity,ease:"linear"}}>
       <Photo i={t.i} className="w-full h-full rounded-[7px] grayscale shadow-lg hover:grayscale-0 transition"/>
      </motion.div>
     </motion.div></div>)}
   </motion.div>

   {/* straight: an endless marquee with a gentle wave */}
   <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] py-4">
    <motion.div className="flex gap-3 w-max" animate={still?{}:{x:["0%","-50%"]}} transition={{duration:26,repeat:Infinity,ease:"linear"}}>
     {[...row,...row].map((n,k)=><motion.div key={k} className="w-20 aspect-square shrink-0" animate={still?{}:{y:[0,-12,0],rotate:[-4,4,-4]}} transition={{duration:3.2,repeat:Infinity,ease:"easeInOut",delay:(k%row.length)*.25}}>
      <Photo i={n} className="w-full h-full rounded-md grayscale shadow-lg hover:grayscale-0 transition"/>
     </motion.div>)}
    </motion.div>
   </div>
  </div>
 </section>;
}
