"use client";

import { Blossom } from "./Sakura";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Mail, X, Heart } from "lucide-react";
import portrait from "../../public/jagdish.webp";
import lake from "../../public/afterglow.webp";

const notes = [
  ["The wall", "Two cups", "If we lived on opposite sides of a wall, I’d learn the little click of your kettle. One evening I’d put mine on too. Two cups of tea, cooling in different rooms, keeping each other company."],
  ["The lit side", "Outside the frame", "I can draw the moon with a circle and a little light. You’re harder to draw. Every time I think I’ve finished, I remember how much of you I haven’t met."],
  ["Rough draft", "Before I press send", "I wrote a beautiful message, then deleted it. It sounded like somebody much braver than me. Here’s the one I kept. I saw something funny today and missed telling you."],
  ["The cautious voice", "A small invitation", "There’s a place by the lake where the boats knock gently against each other. I’d like to take you there. We can talk about anything. We can also just listen to the boats."],
  ["Cathedral, exit", "One hello", "You said hello. By the time I reached the stairs, I’d imagined a whole Sunday with you. I came back down to earth smiling. A hello was already a lovely thing to have."],
  ["Let you be the moon", "An open seat", "I’ve left a little room beside me in the boat. If you’d like to come, I’ll hold it steady while you step in. If you’d rather stay on shore, I’ll wave."],
];

export default function Letters() {
  const reader = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [movement, title, letter] = notes[index];
  function turn(step: number) {
    setIndex((n) => (n + step + notes.length) % notes.length);
    reader.current?.scrollTo(0, 0);
  }
  return (
    <section className="valentine" aria-label="Love letters from Pokhara">
      <Image src={lake} fill priority unoptimized alt="A lantern in a wooden boat beneath the full moon on Phewa Lake, framed by roses" />
      <div className="embers" aria-hidden="true">{Array.from({length:26},(_,i)=>
        <i key={i} style={{left:(i*37%99)+"%",top:(i*73%97)+"%",animationDelay:-i*1.17+"s"}} />)}</div>
      <div className="sheet invitation">
        <p className="hand">A spring for two</p>
        <h1 className="display">For you, <em>always.</em></h1>
        <p className="dedication">My love, I could give you the moon. But I’d rather sit beside you and watch it turn to a thousand little coins on Phewa Lake.</p>
        <div className="openers">
          <button className="pill" aria-haspopup="dialog" onClick={()=>reader.current?.showModal()}><Mail size={19}/> Open a letter</button>
          <a href="https://moon.jagdishsah.com.np/">The Lit Side <ArrowUpRight size={17}/></a>
        </div>
        <div className="byline">
          <Link href="/about/" aria-label="My story — About Jagdish Sah"><Image src={portrait} alt="" sizes="80px"/> From Jagdish</Link>
          <Link className="cv-shortcut" href="/cv/">My love CV</Link>
        </div>
      </div>
      <div className="shore sheet"><a href="#selected">Our story <ArrowDown size={16}/></a><button type="button" data-catch aria-haspopup="dialog"><Blossom/> Catch a blossom</button></div>
      <dialog ref={reader} className="letterpaper" aria-labelledby="letter-title" onKeyDown={e=>{
        if(e.key==="ArrowLeft")turn(-1);
        if(e.key==="ArrowRight")turn(1);
      }}>
        <button className="seal" aria-label="Close letter" onClick={()=>reader.current?.close()}><X size={21}/></button>
        <Heart size={26} fill="currentColor" aria-hidden="true"/>
        <div aria-live="polite" aria-atomic="true" className="stationery">
          <p className="kicker">Letter 0{index+1} / 06 · {movement}</p>
          <h2 id="letter-title">{title}</h2>
          <p>{letter}</p>
          <p className="hand">Yours, Jagdish</p>
        </div>
        <div className="turn"><button aria-label="Previous letter" onClick={()=>turn(-1)}><ArrowLeft size={20}/></button>
          <a href="https://moon.jagdishsah.com.np/web/the-lit-side.html">Read The Lit Side ↗</a>
          <button aria-label="Next letter" onClick={()=>turn(1)}><ArrowRight size={20}/></button>
        </div>
      </dialog>
    </section>
  );
}
