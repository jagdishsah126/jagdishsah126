import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
const gifts = [
  ["luna-pet","Luna Pet","https://github.com/jagdishsah126/Pet","A little Himalayan fox for the nights spent studying and the quiet hours between messages. Luna brings playful animations, gentle reminders and focus sessions to Linux and Android, offline by default. Explore the source, stable downloads and 2.0 betas."],
  ["the-moon","The Lit Side","https://moon.jagdishsah.com.np/","The moon keeps half her face to herself. I want to spend years discovering you, and still leave room for your mysteries."],
  ["project-zara","Project Zara","https://project.myzara.us.ci/","A sky for the things a camera misses. A laugh halfway through a kiss. A letter sleeping until the day you need it."],
  ["merge-conflict-love","Ask Her","https://askher.jagdishsah.com.np/","I had a very elegant speech prepared. Then you smiled. Here’s what the butterflies came up with instead."],
];
export default function Keepsakes(){
  return <section className="sheet showcase">
    <h2 className="display">Made with <em>love</em></h2>
    <div className="examples">{gifts.map(([id,name,url,note])=>
      <article key={id} id={id}>
        <a href={url}><Image unoptimized src={id === "luna-pet" ? "/screens/luna-pet.png" : "/screens/"+id+".jpg"} alt={id === "luna-pet" ? "Luna, the Himalayan fox companion" : ""} width={id === "luna-pet" ? 128 : 800} height={id === "luna-pet" ? 128 : 520} style={id === "luna-pet" ? { objectFit: "contain", background: "#291d30" } : undefined}/><h3>{name} <ArrowUpRight size={19} aria-hidden="true"/></h3></a>
        <p>{note}</p>
      </article>)}</div>
    <aside className="moonlinks">
      <p className="hand">Still awake?</p>
      <a href="https://moon.jagdishsah.com.np/web/moonwater.html">Moonwater ↗</a>
      <a href="https://moon.jagdishsah.com.np/web/moon.html">A moon over Kathmandu ↗</a>
    </aside>
  </section>
}
