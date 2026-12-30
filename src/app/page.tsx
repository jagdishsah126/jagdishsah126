import Link from "next/link";
import Letters from "./Letters";
import Keepsakes from "./Keepsakes";

export default function Home() {
  return <>
    <Letters />
    <section className="sheet binding" id="selected">
      <p className="kicker">Emotions Unexpressed · Nine chapters</p>
      <h2 className="display">The things I <em>kept for you</em></h2>
      <p>In Room 204, a teacher read a poem aloud. Somewhere between two lines, I found a sentence of my own. It took a classroom, a bus in Kathmandu and an evening by the water to learn how to say it.</p>
      <Link className="text-link" href="/topics/">Begin in Room 204 →</Link>
    </section>
    <Keepsakes />
    <section className="sheet binding">
      <p className="hand">One last thing, my love…</p>
      <h2 className="display">May I have your <em>ordinary days?</em></h2>
      <p>The rain has come in through the kitchen window. The tea is getting cold. You’re halfway through a story, and I wouldn’t move to close that window for the world.</p>
      <Link className="text-link" href="/cv/">Read my love CV →</Link>
    </section>
  </>;
}
