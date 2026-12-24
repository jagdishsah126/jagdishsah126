'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import SkillsGrid from '@/components/about/SkillsGrid';
import Timeline from '@/components/about/Timeline';
import { Database, LineChart, Code2, Sparkles, Quote, Heart, Bot } from 'lucide-react';
import { NEPSE, PERSONAL } from '@/data/site';

export default function AboutPage() {
  const interests = [
    {
      title: 'Quantitative NEPSE Analysis',
      icon: LineChart,
      desc: 'Reading broker accumulation, volume-price spread and sector momentum from raw floorsheet data instead of rumours.',
    },
    {
      title: 'Open Data Pipelines',
      icon: Database,
      desc: 'Building autonomous scrapers and archives so independent Nepali developers never face financial data paywalls.',
    },
    {
      title: 'Human-AI Collaboration',
      icon: Code2,
      desc: 'Pair-programming with agentic AI tools to design, implement and review software faster without losing intent.',
    },
    {
      title: 'Creative Engineering',
      icon: Sparkles,
      desc: 'Exploring automation, interactive web experiments, science and the cosmos with an infinite mindset.',
    },
  ];

  return (
    <main className="min-h-screen py-12 md:py-16 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12 md:mb-16 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">About &amp; Journey</h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Computer Engineering student at IOE WRC Pokhara, NEPSE market analyst and builder from Bishnupur, Siraha, Nepal. Currently in 3rd semester with zero backlogs.
        </p>
      </motion.div>

      <section className="mb-16 md:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="prose dark:prose-invert max-w-none text-lg text-gray-700 dark:text-gray-300 space-y-6 bg-white dark:bg-gray-800 p-6 sm:p-10 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm"
        >
          <blockquote className="border-l-4 border-blue-500 pl-4 italic text-lg sm:text-xl text-blue-600 dark:text-blue-400 font-medium">
            &ldquo;{PERSONAL.motto}&rdquo;
          </blockquote>

          <p>
            Hello! I am <strong>Jagdish Sah</strong>, currently pursuing my <strong>Bachelor in Computer Engineering (BCT)</strong> in the 3rd semester at <strong>Tribhuvan University, IOE Western Regional Campus (WRC)</strong>, Pokhara.
          </p>

          <p>{PERSONAL.bio}</p>

          <p>
            As a developer, I build clean, scalable web applications with <strong>Next.js</strong>, <strong>React</strong>, <strong>TypeScript</strong>, <strong>Tailwind CSS</strong> and <strong>Python</strong>. I also work on NEPSE tooling — from the open{' '}
            <strong>
              <a
                href="https://github.com/jagdishsah126/nepse-floorsheet-archive"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 underline"
              >
                nepse-floorsheet-archive
              </a>
            </strong>{' '}
            pipeline to market screening dashboards and trading journals.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose pt-2">
            <div className="p-5 rounded-xl bg-blue-50/70 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40">
              <div className="flex items-center gap-2 mb-2 text-blue-600 dark:text-blue-400">
                <Heart className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-bold text-gray-900 dark:text-white">{PERSONAL.fatherTribute.title}</h2>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{PERSONAL.fatherTribute.description}</p>
            </div>
            <div className="p-5 rounded-xl bg-indigo-50/70 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/40">
              <div className="flex items-center gap-2 mb-2 text-indigo-600 dark:text-indigo-400">
                <Bot className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-bold text-gray-900 dark:text-white">{PERSONAL.aiPhilosophy.title}</h2>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{PERSONAL.aiPhilosophy.description}</p>
            </div>
          </div>

          <div className="not-prose pt-2">
            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Languages</h2>
            <div className="flex flex-wrap gap-2">
              {PERSONAL.languages.map((language) => (
                <span key={language.name} className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                  {language.name} · {language.role}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mb-16 md:mb-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Technical Skills</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Every skill is linked to the projects where I have actually used it.
          </p>
        </div>
        <SkillsGrid />
      </section>

      <section className="mb-16 md:mb-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Academic &amp; Project Journey</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            From Bishnupur and Bardiya to IOE WRC Pokhara — the path that shaped how I build.
          </p>
        </div>
        <Timeline />
      </section>

      <section className="mb-16 md:mb-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">NEPSE Approach</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {NEPSE.tradingStyle} — {NEPSE.summary}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {NEPSE.philosophyPoints.map((point, idx) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(idx, 3) * 0.08 }}
              className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{point.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{point.desc}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 text-sm text-gray-600 dark:text-gray-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 rounded-xl p-4">
          <Quote className="inline w-4 h-4 mr-1.5 -mt-0.5" aria-hidden="true" />
          {NEPSE.v2Vision}
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center">Core Interests</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map((interest, idx) => {
            const Icon = interest.icon;
            return (
              <motion.div
                key={interest.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min(idx, 3) * 0.08 }}
                className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 text-center hover:-translate-y-2 transition-transform"
              >
                <div className="w-12 h-12 mx-auto bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{interest.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{interest.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link href="/portfolio" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-md active:scale-95">
            Explore Portfolio
          </Link>
          <Link href="/cv" className="px-6 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white dark:hover:text-white font-semibold rounded-xl transition-all active:scale-95">
            View My CV
          </Link>
        </div>
      </section>
    </main>
  );
}
