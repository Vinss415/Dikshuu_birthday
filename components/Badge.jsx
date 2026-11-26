"use client";
import {useState} from "react";
import {motion} from "framer-motion";
import {CONFIG} from "@/lib/config";
import Photo from "./Photo";
export default function Badge(){
 const [back,setBack]=useState(false);
 const face="absolute inset-0 p-4 rounded-2xl bg-gradient-to-br from-[#eee3c8] to-[#dccfa8] shadow-2xl [backface-visibility:hidden]";
 return <section aria-label="ID badge" className="relative min-h-svh grid justify-items-center content-start overflow-hidden dots">
  <button onClick={()=>setBack(!back)} className="absolute top-4 right-4 rounded-full bg-ink text-white text-xs font-bold tracking-wider uppercase px-4 py-2">{back?"Show front":"Show back"}</button>
  <div className="relative w-0.5 h-[250px]"><i className="absolute top-0 -left-[46px] w-[15px] h-[270px] bg-[#111] origin-top -rotate-[13deg]"/><i className="absolute top-0 left-[31px] w-[15px] h-[270px] bg-[#111] origin-top rotate-[13deg]"/></div>
  <motion.div animate={{rotate:back?0:[-2,2]}} transition={{duration:5,repeat:Infinity,repeatType:"reverse",ease:"easeInOut"}} style={{originY:0,perspective:1000}} className="-mt-1.5 relative z-10 w-[200px] h-[300px]">
   <motion.div animate={{rotateY:back?180:0}} transition={{duration:.9}} style={{transformStyle:"preserve-3d"}} className="w-full h-full relative">
    <div className={face}><b className="block text-[.7rem] tracking-[.14em] text-gold">HAPPY BIRTHDAY</b><em className="block not-italic font-extrabold text-xl mt-1">{CONFIG.name}</em><Photo i={1} className="absolute inset-x-3 bottom-3 h-[125px] rounded-[10px]"/></div>
    <div className={face} style={{transform:"rotateY(180deg)"}}><b className="block text-[.7rem] tracking-[.14em] text-gold">MAKE A WISH</b><p className="font-serif text-[.82rem] leading-normal mt-3">{CONFIG.message}</p></div>
   </motion.div></motion.div></section>;
}
