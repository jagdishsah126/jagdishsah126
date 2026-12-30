import Image from 'next/image';
import HeroSection from '@/components/home/HeroSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <section id="selected" className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="mb-6 text-3xl font-bold">Selected work</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ['floorsheet-visual', 'NEPSE Broker Flow'],
            ['canteen-pwa', 'WRC Hostel Canteen'],
            ['the-moon', 'The Lit Side'],
          ].map(([id, name]) => (
            <a key={id} href={'https://nature.jagdishsah.com.np/projects/#'+id}
               className="overflow-hidden rounded-2xl border border-slate-500 bg-slate-900 text-white">
              <Image width={1200} height={780} unoptimized src={'/screens/'+id+'.jpg'} alt="" />
              <span className="block p-4 font-semibold">{name} ↗</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
