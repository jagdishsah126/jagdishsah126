import Link from "next/link";
import Print from "./Print";

export const metadata = {title:"A CV for my life partner"};
const vows = [
  ["My mother tongue", "I grew up speaking Maithili in Bishnupur. One evening, teach me the word your family uses for the last little bit of daylight. I want our home to have a dictionary only we can write."],
  ["What I learned in Room 204", "Silence can hold a whole poem. It can also leave someone guessing. So here, in the plainest words I know, I love you. I want a life with you."],
  ["What I bring to our kitchen", "Two cups, the patience to peel an orange in one long ribbon, and a perfectly selfish wish to be the person you tell first when something funny happens."],
  ["On the days we lose our way", "If I hurt you, I’ll stay long enough to hear the whole sentence. I’ll say what I’m sorry for. And when tomorrow comes, I’ll give that apology hands."],
  ["Where I see us at eighty", "Beside Phewa, counting the moons a single oar can make. You’ll have heard my favourite story a hundred times. I hope you’ll interrupt and tell the part I always get wrong."],
];
export default function LoveCV(){
  return <div className="sheet folio">
    <article className="vellum">
      <header><span>From Jagdish Sah</span><span aria-hidden="true">♥</span><span>For my life partner</span></header>
      <h1>A curriculum <em>amoris</em></h1>
      <p className="salute">My love,</p>
      <p>I saved a cherry blossom between these pages for you. Come closer. That faint pink line down the middle is where I folded a whole spring to fit inside an envelope.</p>
      {vows.map(([title,text])=><section key={title}><h2>{title}</h2><p>{text}</p></section>)}
      <section><h2>A little companion for ordinary days</h2><p>I built <Link href="/projects/#luna-pet">Luna Pet</Link>, an offline-first Himalayan fox for Linux and Android, with little animations, reminders and quiet study sessions.</p></section>
      <p className="question">Will you grow old with me, one ordinary day at a time?</p>
      <p className="salute">Yours, Jagdish</p>
    </article>
    <div className="paperActions no-print"><Print/><Link href="/contact/">Write back →</Link></div>
  </div>
}
