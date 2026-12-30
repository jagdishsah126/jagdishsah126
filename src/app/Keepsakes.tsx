import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
const gifts = [
  ["the-moon","The Lit Side","https://moon.jagdishsah.com.np/","The moon keeps half her face to herself. I want to spend years discovering you, and still leave room for your mysteries."],
  ["project-zara","Project Zara","https://project.myzara.us.ci/","A sky for the things a camera misses. A laugh halfway through a kiss. A letter sleeping until the day you need it."],
  ["merge-conflict-love","Ask Her","https://askher.jagdishsah.com.np/","I had a very elegant speech prepared. Then you smiled. Here’s what the butterflies came up with instead."],
];
export default function Keepsakes(){
  return <section className="sheet showcase">
    <h2 className="display">Made with <em>love</em></h2>
    <div className="examples">{gifts.map(([id,name,url,note])=>
      <article key={id} id={id}>
        <a href={url}><Image unoptimized src={"/screens/"+id+".jpg"} alt="" width={800} height={520}/><h3>{name} <ArrowUpRight size={19} aria-hidden="true"/></h3></a>
        <p>{note}</p>
      </article>)}</div>
    <aside className="moonlinks">
      <p className="hand">Still awake?</p>
      <a href="https://moon.jagdishsah.com.np/web/moonwater.html">Moonwater ↗</a>
      <a href="https://moon.jagdishsah.com.np/web/moon.html">A moon over Kathmandu ↗</a>
    </aside>
  </section>
}
