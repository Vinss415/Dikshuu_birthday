"use client";
import {useEffect,useRef} from "react";
import {useInView} from "framer-motion";
import {CONFIG,photoStyle} from "@/lib/config";

const FADE=0.03;          // how fast the water "dries" (higher = faster)
const BRUSH=34;           // base splash radius in px

export default function SplashReveal(){
 const sec=useRef(null),cv=useRef(null),inView=useInView(sec,{amount:.4});
 const S=useRef({last:null,demo:false});

 useEffect(()=>{
  const el=sec.current,c=cv.current;if(!el||!c)return;
  let w=el.clientWidth,h=el.clientHeight;c.width=w;c.height=h;
  const d=c.getContext("2d"),mask=document.createElement("canvas"),photo=document.createElement("canvas");
  [mask,photo].forEach(k=>{k.width=w;k.height=h});const m=mask.getContext("2d"),p=photo.getContext("2d");

  const paintPhoto=img=>{ // cover-fit the photo (or a gradient placeholder) into the offscreen canvas
   if(img){const r=Math.max(w/img.width,h/img.height);p.drawImage(img,(w-img.width*r)/2,(h-img.height*r)/2,img.width*r,img.height*r)}
   else{const g=p.createLinearGradient(0,0,w,h);const st=photoStyle(0).backgroundImage.match(/hsl\([^)]+\)/g)||["#d9a5b3","#8a5a6a"];g.addColorStop(0,st[0]);g.addColorStop(1,st[1]);p.fillStyle=g;p.fillRect(0,0,w,h)}};
  paintPhoto();
  if(CONFIG.photos.length){const im=new Image();im.onload=()=>paintPhoto(im);im.src=CONFIG.photos[0]}

  S.current.stamp=(x,y,speed=10)=>{ // one splash: a main blob plus flying droplets
   const r=BRUSH+Math.min(speed,40)*.7;m.fillStyle="#fff";m.beginPath();m.arc(x,y,r,0,Math.PI*2);m.fill();
   for(let k=0;k<4;k++){const a=Math.random()*Math.PI*2,dist=r+8+Math.random()*55;m.beginPath();m.arc(x+Math.cos(a)*dist,y+Math.sin(a)*dist,2+Math.random()*8,0,Math.PI*2);m.fill()}};

  let raf;const tick=()=>{
   m.globalCompositeOperation="destination-out";m.fillStyle=`rgba(0,0,0,${FADE})`;m.fillRect(0,0,w,h);m.globalCompositeOperation="source-over";
   d.clearRect(0,0,w,h);d.drawImage(mask,0,0);d.globalCompositeOperation="source-in";d.drawImage(photo,0,0);d.globalCompositeOperation="source-over";
   raf=requestAnimationFrame(tick)};
  S.current.start=()=>{cancelAnimationFrame(raf);tick()};S.current.stop=()=>cancelAnimationFrame(raf);
  return()=>cancelAnimationFrame(raf);
 },[]);

 useEffect(()=>{ // run the loop only while visible; play a short demo swipe the first time
  if(!inView){S.current.stop?.();return}
  S.current.start?.();
  if(!S.current.demo){S.current.demo=true;let t=0;const el=sec.current,iv=setInterval(()=>{t+=1;const x=el.clientWidth*(.2+t/60),y=el.clientHeight*(.5+.18*Math.sin(t/6));S.current.stamp?.(x,y,18);if(t>=36)clearInterval(iv)},35)}
 },[inView]);

 const move=e=>{
  const r=sec.current.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,l=S.current.last;
  if(l){const dx=x-l.x,dy=y-l.y,dist=Math.hypot(dx,dy),n=Math.max(1,Math.floor(dist/12));
   for(let i=1;i<=n;i++)S.current.stamp?.(l.x+dx*i/n,l.y+dy*i/n,dist)}
  else S.current.stamp?.(x,y);
  S.current.last={x,y}};

 return <section ref={sec} aria-label="Birthday wish" onPointerMove={move} onPointerLeave={()=>S.current.last=null} onPointerDown={move}
  className="relative h-[85vh] min-h-[520px] overflow-hidden bg-paper grid place-items-center text-center px-5 touch-pan-y cursor-crosshair">
  <svg width="0" height="0" className="absolute" aria-hidden><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b"/><feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"/></filter></svg>
  <div>
   <span className="text-[.7rem] tracking-[.2em] uppercase text-gold">♥ Wishing you a happy birthday ♥</span>
   <h2 className="font-display text-[clamp(3rem,14vw,8rem)] leading-none my-4 select-none">Happy Birthday</h2>
   <p className="font-serif italic text-muted max-w-[38ch] mx-auto leading-relaxed">{CONFIG.message}</p>
   <p className="mt-6 text-[.65rem] tracking-[.18em] uppercase text-ink/40">Drag your cursor across the page</p>
  </div>
  <canvas ref={cv} className="absolute inset-0 w-full h-full pointer-events-none" style={{filter:"url(#goo)"}}/>
 </section>;
}
