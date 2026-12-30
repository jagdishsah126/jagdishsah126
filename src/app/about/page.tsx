import Image from "next/image";
import Link from "next/link";
import JourneyAlbum from "../../components/postcards/JourneyAlbum";
import portrait from "../../../public/jagdish.webp";
export const metadata = {title:"Before you knew me"};
const leaves = [
  ["childhood","The boy in the sunglasses","I grew up in Bishnupur, Siraha. Sometimes I wish you could meet this boy. He’d put on his best sunglasses, forget his very best line and grin at you. I still do two of those things."],
  ["friends","The people in the frame","When we look at old photographs together, tell me who was behind the camera. Tell me who made you laugh just before the shutter clicked. I want to know the people who gave you that laugh."],
  ["outings","A space beside me","One day I’d like to hand a stranger my phone, hurry back to your side and find, when we look at the picture, that we were both looking at each other."],
] as const;
export default function Story(){
  return <div className="sheet binding">
    <Image className="locket" src={portrait} alt="Jagdish smiling beneath the trees" width={130} height={130}/>
    <h1 className="display">Before you <em>knew me</em></h1>
    <p>Come sit beside me. I’ll turn the pages slowly. You can laugh at my hair if I get to hear a story about yours.</p>
    {leaves.map(([album,title,words])=><section className="scrap" key={album}>
      <div><h2>{title}</h2><p>{words}</p></div>
      <JourneyAlbum album={album}/>
    </section>)}
    <Link className="text-link" href="/cv/">The page I saved for you →</Link>
  </div>
}
