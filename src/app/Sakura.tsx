"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play, X } from "lucide-react";

const whispers = [
  "A petal has landed in your hair. For three whole streets I keep its little secret.",
  "If spring lasted just one afternoon, I’d still spend the first half walking to your door.",
  "Imagine a cherry tree outside our window. Every April, the first love letter arrives without a stamp.",
  "On the bus through Kathmandu, my shoulder is keeping a place for your sleepy head.",
  "You say my name and for a second I understand why a bell keeps singing long after the hand has gone.",
  "When we’re grey, remind me to shake the branch above us. I want to see you wearing pink snow again.",
  "I pressed one blossom between these pages. Years from now, when you open this book, we’ll be standing under the same tree.",
];

export function Blossom(){
  return <svg viewBox="-26 -26 52 52" width="32" aria-hidden="true">
    {[0,72,144,216,288].map(angle=><g key={angle} transform={"rotate("+angle+")"}>
      <path fill="#ffd5e0" stroke="#f493ae" strokeWidth=".65" d="M0 2C-15-6-11-20-3-24L0-19 3-24C11-20 15-6 0 2Z"/>
      <path fill="#f68ba8" d="M0 1Q-7-5-4-13L0-6 4-13Q7-5 0 1"/>
      <circle cy="-6" r="1.6" fill="#ffdf89"/>
    </g>)}
    <circle r="3" fill="#b63e66"/>
  </svg>
}

export default function Sakura(){
  const [still,setStill]=useState(true);
  const [index,setIndex]=useState(0);
  const shower=useRef<HTMLDivElement>(null);
  const paper=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setStill(motion.matches);
    sync();
    // Keep the artwork transparent to navigation, links and text selection.
    function catchBloom(event:MouseEvent){
      if(!(event.target instanceof Element) || event.target.closest("a,button,textarea,label,dialog,nav") || window.getSelection()?.toString()) return;
      const onFlower=Array.from(shower.current?.querySelectorAll("svg")??[]).some(node=>{
        const box=node.getBoundingClientRect();
        return box.width>0 && Math.hypot(event.clientX-box.x-box.width/2,event.clientY-box.y-box.height/2)<26;
      });
      if(onFlower) paper.current?.showModal();
    }
    function openFromButton(event:MouseEvent){
      if(event.target instanceof Element && event.target.closest("[data-catch]")) paper.current?.showModal();
      else catchBloom(event);
    }
    motion.addEventListener("change",sync);
    document.addEventListener("click",openFromButton);
    return ()=>{
      motion.removeEventListener("change",sync);
      document.removeEventListener("click",openFromButton);
    };
  },[]);
  return <>
    <div ref={shower} aria-hidden="true" className="sakuraRain" data-still={still}>
      {Array.from({length:42},(_,i)=>
        <span key={i} style={{
          left:(i*37%100)+"%", "--fall":12+i*7%13+"s",animationDelay:-(12+i*7%13)*((i*17+7)%43)/43+"s",
          "--sway":(i%2?-1:1)*(22+i*11%64)+"px","--size":(i%6===0?29:8+i*7%12)+"px",
          "--spin":4+i%5+"s",opacity:i%6===0?.88:.38+i%4*.13,
        } as CSSProperties}>
          <i>{i%6===0?<Blossom/>:<b/>}</i>
        </span>)}
    </div>
    <button type="button" className="wind" aria-label={still?"Start sakura rain":"Pause sakura rain"} title={still?"Start sakura rain":"Pause sakura rain"} onClick={()=>setStill(!still)}>
      {still?<Play size={16}/>:<Pause size={16}/>}
    </button>
    <dialog className="petalNote" ref={paper} aria-labelledby="whisper" onClose={()=>setIndex(n=>(n+1)%whispers.length)}>
      <button className="seal" aria-label="Close blossom" onClick={()=>paper.current?.close()}><X size={20}/></button>
      <Blossom/>
      <p className="kicker">Seven days of spring · 0{index+1}</p>
      <p id="whisper" aria-live="polite">{whispers[index]}</p>
      <button className="hand" onClick={()=>setIndex(n=>(n+1)%whispers.length)}>Catch another →</button>
    </dialog>
  </>
}
