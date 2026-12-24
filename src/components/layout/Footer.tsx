import Link from 'next/link'
import { Mail, Globe, ExternalLink } from 'lucide-react'
import { GithubIcon, LinkedinIcon, FacebookIcon, InstagramIcon, WhatsAppIcon } from '../icons/BrandIcons'
import { PERSONAL, SOCIAL_LINKS } from '@/data/site'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 dark:bg-[#111111] border-t border-gray-200 dark:border-gray-800 mt-auto transition-colors">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Jagdish Sah</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Computer Engineering student at IOE WRC Pokhara and NEPSE market analyst, from Bishnupur, Siraha, Nepal.
            </p>
            <p className="text-xs text-gray-500 italic">
              &ldquo;An explorer navigating the frontiers of a boundless universe.&rdquo;
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Navigation</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">About</Link></li>
              <li><Link href="/portfolio" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Portfolio</Link></li>
              <li><Link href="/github" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">GitHub Accounts</Link></li>
              <li><Link href="/cv" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Interactive CV</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Contact</Link></li>
            </ul>
            <a
              href={SOCIAL_LINKS.linksHub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors"
            >
              All live projects <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">GitHub Dimensions</h3>
            <ul className="space-y-2">
              <li><a href="https://github.com/jagdishsah126" target="_blank" rel="me noopener noreferrer" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">@jagdishsah126 (Flagship Citadel)</a></li>
              <li><a href="https://github.com/DayaSah" target="_blank" rel="me noopener noreferrer" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">@DayaSah (Financial Observatory)</a></li>
              <li><a href="https://github.com/jagdishsah" target="_blank" rel="me noopener noreferrer" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">@jagdishsah (Personal Workshop)</a></li>
              <li><a href="https://github.com/jagdish-sah" target="_blank" rel="me noopener noreferrer" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">@jagdish-sah (Academic Sanctum)</a></li>
              <li><a href="https://github.com/YourZara" target="_blank" rel="me noopener noreferrer" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">@YourZara (AI Agent Horizon)</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Connect &amp; Socials</h3>
            <div className="flex flex-wrap gap-3">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="me noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors" aria-label="Facebook"><FacebookIcon className="w-5 h-5" /></a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="me noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-pink-600 transition-colors" aria-label="Instagram"><InstagramIcon className="w-5 h-5" /></a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="me noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-700 transition-colors" aria-label="LinkedIn"><LinkedinIcon className="w-5 h-5" /></a>
              <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors" aria-label="WhatsApp"><WhatsAppIcon className="w-5 h-5" /></a>
              <a href={SOCIAL_LINKS.githubMain} target="_blank" rel="me noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors" aria-label="GitHub"><GithubIcon className="w-5 h-5" /></a>
              <a href={`mailto:${PERSONAL.email}`} className="text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors" aria-label="Email"><Mail size={20} /></a>
            </div>
            <div className="pt-2 text-xs text-gray-500 flex items-center gap-1.5">
              <Globe size={14} />
              <a href={PERSONAL.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {PERSONAL.domain}
              </a>
            </div>
            <p className="text-xs text-gray-500">{PERSONAL.location}</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            &copy; {currentYear} Jagdish Sah. All rights reserved.
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Built with Next.js, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
