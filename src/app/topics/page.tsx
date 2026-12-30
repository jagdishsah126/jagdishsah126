import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
export const metadata = { title: "Emotions Unexpressed" };
const anthology = "https://emotion.jagdishsah.com.np/";
const chapters = [
  ["quiet-moments","Room 204","A room with four walls and a fifth made of all the things I didn’t say."],
  ["Her_Perception","Her Perception","I turn the desk around and imagine the silence from the other side."],
  ["My_Confession","The Road Not Taken","The teacher reads on. This time, in the margin of the poem, I find my voice."],
  ["Crossover","Kathmandu Crossover","Of all the streets in Kathmandu, of all the buses, this one."],
  ["Her_Silent_war","Her Silent War","What might she have carried that day, besides the things I could see?"],
  ["Void","Screaming into the Void","At midnight the cursor blinks like a distant window answering mine."],
  ["Special_Question","The Special Question","A whole lifetime balanced on the lip of a question."],
  ["Paradise","In Another Universe","Somewhere, the clocks are kinder. Step inside that other life."],
  ["The_Sacred_Echo","The Sacred Echo","Four hours beside Ganga Sagar. The bells fall quiet, and something in me comes to rest."],
];
export default function Anthology(){
  return <div className="sheet binding">
    <p className="kicker">The things I kept for you</p>
    <h1 className="display">Emotions <em>Unexpressed</em></h1>
    <p>Some pages are memories. Some are doors I drew where there was once a wall. When I imagine her side of the story, the words are mine. Only she knows what she felt.</p>
    <a href={anthology} className="text-link">Open the original anthology ↗</a>
    <ol className="chapters">{chapters.map(([path,title,note],i)=>
      <li key={path}><a href={anthology+path+".html"}>
        <span className="kicker">0{i+1}</span><div><h2>{title} <ArrowUpRight size={19} aria-hidden="true"/></h2><p>{note}</p></div>
      </a></li>)}</ol>
    <Link className="text-link" href="/cv/">What I hope comes next →</Link>
  </div>
}
