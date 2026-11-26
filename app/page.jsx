"use client";
import {useRef} from "react";
import {CONFIG} from "@/lib/config";
import Intro from "@/components/Intro";
import Player from "@/components/Player";
import Hero from "@/components/Hero";
import Board from "@/components/Board";
import Magazine from "@/components/Magazine";
import Badge from "@/components/Badge";
import ZoomGallery from "@/components/ZoomGallery";
import SplashReveal from "@/components/SplashReveal";
export default function Page(){
 const audio=useRef(null);
 return <>
  <audio ref={audio} src={CONFIG.audio} loop preload="auto"/>
  <Intro onOpen={()=>audio.current?.play().catch(()=>{})}/>
  <Player audio={audio}/>
  <main>
   <Hero/><Board/><Magazine/>
   <ZoomGallery/>
   <SplashReveal/>
   <Badge/>
  </main></>;
}
