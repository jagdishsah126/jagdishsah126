"use client";
import {useState} from "react";
export default function Reply(){
  const [note,setNote]=useState("");
  return <div className="sheet binding">
    <p className="kicker">A page in your handwriting</p>
    <h1 className="display">Dear <em>Jagdish,</em></h1>
    <label htmlFor="reply">If we had a whole Sunday to ourselves, where would we wake up?</label>
    <textarea id="reply" value={note} maxLength={900} onChange={e=>setNote(e.target.value)} placeholder="I picture us…" rows={6}/>
    <a className="pill" href={"mailto:jagdishsah126@gmail.com?subject=A%20Sunday%20for%20two&body="+encodeURIComponent("Dear Jagdish,\n\n"+note)}>Open my email app ↗</a>
    <small>Your words stay here until you open your email app. You choose when to send them to jagdishsah126@gmail.com.</small>
  </div>
}
