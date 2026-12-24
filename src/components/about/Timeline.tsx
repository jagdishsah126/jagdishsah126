'use client';

import { motion } from 'framer-motion';
import { JOURNEY } from '@/data/site';

export default function Timeline() {
  return (
    <div className="relative">
      {/* Centre line on desktop, left line on mobile */}
      <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-blue-500/40 md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />

      <ol className="space-y-8">
        {JOURNEY.map((item, index) => {
          const alignRight = index % 2 === 1;
          return (
            <li key={item.title} className="relative">
              <motion.div
                initial={{ opacity: 0, x: alignRight ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min(index, 4) * 0.08 }}
                className={`relative pl-12 md:pl-0 md:w-1/2 ${
                  alignRight ? 'md:ml-auto md:pl-10' : 'md:pr-10'
                }`}
              >
                <span
                  className={`absolute left-[10px] top-6 w-3.5 h-3.5 rounded-full bg-blue-500 ring-4 ring-blue-500/20 md:top-7 z-10 ${
                    alignRight ? 'md:left-[-7px]' : 'md:left-auto md:right-[-7px]'
                  }`}
                  aria-hidden="true"
                />
                <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold">
                      {item.period}
                    </span>
                    <span className="inline-block py-1 px-2.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-medium">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                    {item.institution ? `${item.institution} · ${item.location}` : item.location}
                  </p>
                  {item.score && (
                    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">{item.score}</p>
                  )}
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm mb-3">
                    {item.description}
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {item.learnings.map((learning) => (
                      <li key={learning} className="text-xs px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300">
                        {learning}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
