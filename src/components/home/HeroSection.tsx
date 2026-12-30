import Link from 'next/link';
import Image from 'next/image';
import { PERSONAL, EDUCATION } from '@/data/site';
import { projects } from '@/data/projects';
import { githubProfiles } from '@/data/github-profiles';

export default function HeroSection() {
  const stats = [
    { value: String(githubProfiles.length), label: 'GitHub profiles' },
    { value: String(projects.length), label: 'Projects listed' },
    { value: EDUCATION[0].score?.split('•')[0].trim() ?? 'BCT', label: 'IOE WRC Pokhara' },
  ];

  return (
    <section className="legacy-hero relative isolate overflow-hidden px-4 py-12 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="legacy-starfield absolute inset-0 -z-10 pointer-events-none" />
      <div className="max-w-6xl mx-auto grid items-center gap-10 lg:grid-cols-[1fr_0.72fr]">
        <div className="text-center lg:text-left min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 dark:border-blue-900 dark:bg-blue-950/70 dark:text-blue-300">
            <span className="size-2 rounded-full bg-blue-500" aria-hidden="true" />
            {PERSONAL.location}
          </p>
          <h1 className="mt-5 text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
            Hi, I&apos;m <span className="text-blue-700 dark:text-blue-400">{PERSONAL.name}</span>
          </h1>
          <p className="mt-4 text-xl sm:text-2xl font-semibold text-gray-800 dark:text-gray-200">
            Computer engineering student, creative builder &amp; NEPSE analyst.
          </p>
          <p className="mt-4 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed italic">
            &ldquo;{PERSONAL.motto}&rdquo;
          </p>
          <a href="https://nature.jagdishsah.com.np/projects/" className="mt-4 inline-block underline underline-offset-4">Browse project screenshots and case notes →</a>
          <div className="mt-7 flex flex-wrap gap-3 justify-center lg:justify-start">
            <Link href="/portfolio" className="inline-flex items-center justify-center min-h-12 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors">Explore Portfolio</Link>
            <Link href="/cv" className="inline-flex items-center justify-center min-h-12 px-6 border border-blue-600 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/30 font-semibold rounded-xl transition-colors">View My CV</Link>
            <Link href="/github" className="inline-flex items-center justify-center min-h-12 px-6 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 font-semibold rounded-xl transition-colors">GitHub Profiles</Link>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-2 sm:gap-4 max-w-xl mx-auto lg:mx-0 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-gray-900/70 p-3 sm:p-5">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center min-w-0">
                <dt className="text-xs font-medium text-gray-600 dark:text-gray-400">{stat.label}</dt>
                <dd className="mt-1 text-lg sm:text-2xl font-bold text-blue-700 dark:text-blue-300">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="order-first lg:order-last flex justify-center">
          <div className="legacy-portrait relative grid place-items-center size-44 sm:size-56 lg:size-80 rounded-full border border-blue-300/50 dark:border-blue-500/30">
            <div aria-hidden="true" className="absolute inset-2 rounded-full border border-dashed border-indigo-400/40" />
            <div className="relative size-[77%] rounded-full overflow-hidden ring-4 ring-blue-500/30 shadow-lg">
              <Image src="/images/profile.webp" alt={PERSONAL.name} fill sizes="(min-width: 1024px) 246px, (min-width: 640px) 172px, 136px" className="object-cover" priority />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
