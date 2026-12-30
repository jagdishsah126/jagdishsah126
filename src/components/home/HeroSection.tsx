import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, MapPin, FileText } from 'lucide-react'
import { PERSONAL } from '@/data/site'
import { projects } from '@/data/projects'
import { githubProfiles } from '@/data/github-profiles'

const satellites = [
  ['26', 'Broker flow'],
  ['2', 'WRC Canteen'],
  ['24', 'The Moon'],
]

export default function HeroSection() {
  return (
    <section className="sky">
      <div className="intro max-w-6xl mx-auto px-5">
        <div className="identity">
          <p className="flex items-center gap-2 text-sm font-medium">
            <MapPin size={16} /> Pokhara, Nepal <span aria-hidden="true">·</span> IOE WRC
          </p>
          <h1>{PERSONAL.name}</h1>
          <p className="specialty">Computer engineering student &amp; NEPSE analyst</p>
          <p className="summary">
            From Siraha, now studying in Pokhara. I build tools to explore Nepal’s stock market, track
            hostel bills and make Linux a little easier to use.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className="action" href="/portfolio">
              Explore projects <ArrowRight size={18} />
            </Link>
            <Link className="action outline-action" href="/cv">
              <FileText size={17} /> View CV
            </Link>
          </div>
          <a
            className="mt-5 underline underline-offset-4 inline-flex items-center gap-2 text-sm"
            href="https://nature.jagdishsah.com.np/projects/"
          >
            Project screenshots and case notes <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="orbit" role="group" aria-label="Selected projects">
          <div className="track" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="portrait">
            <Image
              src="/images/profile.webp"
              alt="Jagdish Sah"
              fill
              sizes="(max-width: 740px) 190px, 270px"
              preload
              className="object-cover"
            />
          </div>
          {satellites.map(([id, name]) => (
            <a className={'satellite satellite-' + id} key={id} href={'/portfolio#project-' + id}>
              {name} <ArrowUpRight size={15} />
            </a>
          ))}
        </div>
      </div>
      <div className="overview max-w-6xl mx-auto px-5">
        <Link href="/portfolio">
          <b>{projects.length}</b> projects
        </Link>
        <Link href="/github">
          <b>{githubProfiles.length}</b> GitHub profiles
        </Link>
        <Link href="/about#journey">
          <b>{PERSONAL.nowStatus.academics.split(' ')[0]}</b> semester
        </Link>
      </div>
    </section>
  )
}
