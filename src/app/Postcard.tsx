"use client";

import Link from "next/link";
import React, { useState } from "react";
import { ArrowUpRight, ArrowDown, RotateCw, Mountain, Mail, Plus, Shuffle } from "lucide-react";
import { PORTFOLIO_DATA as data } from "../data/portfolioData";
import "./postcard.css";

const { personal, journey, planets, moons, comets } = data;
const projects = [...planets, ...moons, ...comets];
const labels = { data: "Markets", web: "Web", system: "Desktop", creative: "Creative", extension: "Extensions", academic: "Coursework" };
const number = (n: number) => String(n).padStart(2, "0");

export default function Postcard() {
  const [back, flip] = useState(false);
  const [stop, visit] = useState(0);
  const [filter, choose] = useState("All");
  const [open, expand] = useState("");
  const place = journey[stop];
  const visible = projects.filter(p => filter === "All" || labels[p.category] === filter);
  function surprise() {
    const options = projects.filter(p => p.id !== open);
    const id = options[Math.floor(Math.random() * options.length)].id;
    choose("All");
    expand(id);
    requestAnimationFrame(() => document.getElementById(id)?.focus());
  }

  return <article className="post" id="top">
    <div className="paper">
      <nav aria-label="Portfolio">
        <a className="mark" href="#top"><Mountain size={32} /> <span>Postcards<br/>from Nepal</span></a>
        <a href="#work">Projects</a><Link href="/cv/">CV</Link>
        <a className="letter" href="#write"><Mail size={17}/> Contact</a>
      </nav>
      <div className="intro">
        <div><small>पोखरा &nbsp; / &nbsp; Pokhara, Nepal</small>
          <h1>{personal.preferredName} <em>Sah</em></h1>
        </div>
        <p>I study computer engineering at IOE WRC. I build tools for Nepal’s stock market, apps for hostel life, and the occasional poem you can touch.</p>
      </div>
      <section className="card" aria-label="Postcard from Pokhara">
        {back ? <div className="reverse" key="back">
          <div className="story" aria-live="polite">
            <small>Stop {number(stop + 1)} / {number(journey.length)} · {place.period}</small>
            <h2>{place.location.split(",")[0]}</h2>
            <p>{place.description}</p>
          </div>
          <div className="route">
            <small>My journey through Nepal</small>
            {journey.map((j,i) => <button key={j.period} aria-pressed={i===stop} onClick={()=>visit(i)}>
              {number(i+1)} &nbsp; {j.location.split(",")[0]}</button>)}
          </div>
        </div> : <div key="front" className="scene" role="img" aria-label="Illustration of a red sailboat on Phewa Lake under Machhapuchhre at sunrise"/>}
        <div className="caption">
          <small>{back ? "02 / 02   •   Along the way" : "01 / 02   •   Phewa Lake"}</small>
          <button onClick={()=>flip(!back)}><RotateCw size={17}/>{back ? "See the lake" : "Flip for my story"}</button>
        </div>
      </section>
      <section id="work">
        <div className="line"><h2>Project index <sup>{projects.length}</sup></h2>
          <button onClick={surprise}><Shuffle size={17}/> Surprise me</button></div>
        <div className="filters" aria-label="Filter projects" role="group">
          {["All", ...Object.values(labels)].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{choose(f);expand("");}}>{f}</button>)}
        </div>
        {visible.map(p=>{
          const active = p.id===open;
          const privateRepo = ["nepse-data","my-nepse-diary"].includes(p.id);
          return <div className="entry" key={p.id}>
            <button id={p.id} aria-expanded={active} onClick={()=>expand(active?"":p.id)}>
              <small>{number(projects.indexOf(p)+1)}</small>
              <strong>{p.name.replace(/[_-]/g," ")}</strong>
              <small>{labels[p.category]}</small><Plus size={23}/>
            </button>
            {active && <div className="notes">
              <p>{p.description}</p>
              <small>{p.techStack.join("  ·  ")}</small>
              <div>{p.liveUrl && <a href={p.liveUrl}>Open project <ArrowUpRight size={16}/></a>}
                {privateRepo ? <small>Private project</small> : p.githubUrl && <a href={p.githubUrl}>Source code <ArrowUpRight size={16}/></a>}
              </div>
            </div>}
          </div>;
        })}
      </section>
      <section id="write">
        <small>Return address &nbsp; / &nbsp; {personal.hometown}</small>
        <h2>Write back.</h2>
        <a href={"mailto:"+personal.email}>{personal.email} <ArrowUpRight/></a>
        <div className="links"><a href={personal.githubMain}>GitHub ↗</a><Link href="/topics/">Writing</Link><Link href="/nepse/">NEPSE</Link><Link href="/spaces/">Spaces</Link><a href="#top">Top <ArrowDown size={15} style={{transform:"rotate(180deg)"}}/></a></div>
      </section>
    </div>
  </article>;
}
