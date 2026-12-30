import Link from "next/link";
import Keepsakes from "../Keepsakes";
export const metadata = { title: "Keepsakes" };
export default function Gifts(){
  return <>
    <div className="sheet binding">
      <p className="kicker">For your bedside drawer</p>
      <h1 className="display">Little <em>keepsakes</em></h1>
      <p>For the nights when we’re a little too far apart to share a blanket, pull one of these close.</p>
      <Link className="text-link" href="/topics/">Emotions Unexpressed · Open the anthology →</Link>
    </div>
    <Keepsakes />
  </>
}
