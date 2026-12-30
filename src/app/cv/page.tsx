'use client';

import { Printer, Mail, MapPin, Globe, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons';
import { cvData } from '@/data/cv-data';

export default function CVPage() {
  const handlePrint = () => {
    window.print();
  };

  const { personalInfo, education, experience, skills, projects, interests, languages, aiUsage, careerDirection } = cvData;

  return (
    <main className="resume min-h-screen bg-gray-50 dark:bg-gray-900 py-8 md:py-12 px-4 print:py-0 print:bg-white print:text-black">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-end mb-6 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-md active:scale-95"
          >
            <Printer size={20} />
            <span>Print / Save PDF</span>
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 shadow-xl print:shadow-none rounded-2xl print:rounded-none overflow-hidden border border-gray-200 dark:border-gray-700 print:border-none">
          {/* Header */}
          <div className="resume-head bg-linear-to-r from-gray-900 via-gray-800 to-gray-900 text-white p-6 sm:p-10 print:bg-white print:text-black print:border-b-2 print:border-gray-300">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2 tracking-tight">{personalInfo.name}</h1>
            <h2 className="text-base sm:text-xl text-blue-400 print:text-gray-600 mb-6 font-medium">{personalInfo.title}</h2>

            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-300 print:text-gray-600">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1.5 hover:text-white"><Mail size={16} /> {personalInfo.email}</a>
              <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="flex items-center gap-1.5 hover:text-white"><Phone size={16} /> {personalInfo.phone}</a>
              <div className="flex items-center gap-1.5"><MapPin size={16} /> {personalInfo.location}</div>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white"><GithubIcon className="w-4 h-4" /> @Jagdishsah126</a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white"><LinkedinIcon className="w-4 h-4" /> LinkedIn</a>
              <a href={personalInfo.domain} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white"><Globe size={16} /> jagdishsah.com.np</a>
            </div>
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            {/* Summary */}
            <section>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white print:text-black mb-3 pb-2 border-b-2 border-gray-200 dark:border-gray-700 print:border-gray-300 uppercase tracking-wider">Professional Summary</h2>
              <p className="text-gray-700 dark:text-gray-300 print:text-black leading-relaxed text-sm sm:text-base">
                {personalInfo.summary}
              </p>
            </section>

            {/* Education */}
            <section>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white print:text-black mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700 print:border-gray-300 uppercase tracking-wider">Education History</h2>
              <div className="space-y-5">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-1 mb-1">
                      <h3 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white print:text-black">{edu.degree}</h3>
                      <span className="text-blue-600 dark:text-blue-400 print:text-gray-600 font-semibold text-sm whitespace-nowrap">{edu.year}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-gray-600 dark:text-gray-400 print:text-gray-800 text-sm">
                      <span>{edu.institution}</span>
                      <span aria-hidden="true">·</span>
                      <span>{edu.location}</span>
                      {edu.score && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-blue-600 dark:text-blue-400 print:text-gray-700">{edu.score}</span>
                        </>
                      )}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 print:text-gray-800 text-sm mt-1">{edu.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white print:text-black mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700 print:border-gray-300 uppercase tracking-wider">Experience &amp; Projects</h2>
              <div className="space-y-5">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-1 mb-1">
                      <h3 className="font-bold text-base text-gray-900 dark:text-white print:text-black">{exp.role}</h3>
                      <span className="text-blue-600 dark:text-blue-400 print:text-gray-600 font-semibold text-sm whitespace-nowrap">{exp.duration}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 print:text-gray-800 text-sm mb-2">{exp.company} — {exp.description}</p>
                    <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 print:text-black text-sm space-y-1">
                      {exp.achievements.map((achievement) => (
                        <li key={achievement}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Technical Skills */}
            <section>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white print:text-black mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700 print:border-gray-300 uppercase tracking-wider">Technical Skills</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                {skills.map((cat) => (
                  <div key={cat.category} className="bg-gray-50 dark:bg-gray-800/60 p-4 rounded-xl border border-gray-100 dark:border-gray-700 print:border-gray-300 print:bg-white">
                    <h3 className="font-bold text-gray-900 dark:text-white print:text-black mb-1">{cat.category}</h3>
                    <p className="text-gray-700 dark:text-gray-300 print:text-black">{cat.items.join(', ')}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Projects */}
            <section className="project-history">
              <h2 className="text-sm font-bold text-gray-900 dark:text-white print:text-black mb-4 pb-2 border-b-2 border-gray-200 dark:border-gray-700 print:border-gray-300 uppercase tracking-wider">Featured Projects</h2>
              <div className="resume-projects space-y-4 text-sm">
                {projects.map((proj) => (
                  <div key={proj.name}>
                    <div className="flex flex-wrap justify-between items-baseline gap-1 mb-1">
                      <h3 className="font-bold text-gray-900 dark:text-white print:text-black">{proj.url?<a href={proj.url} target="_blank" rel="noopener noreferrer">{proj.name}</a>:proj.name}</h3>
                      <span className="text-blue-600 dark:text-blue-400 font-medium">{proj.tech}</span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 print:text-black">
                      {proj.description}{' '}
                      {proj.url?<a href={proj.url} className="text-blue-700 dark:text-blue-300 underline" target="_blank" rel="noopener noreferrer">{proj.url.replace('https://', '')}</a>:<span>Private repository</span>}
                      {proj.liveUrl && (
                        <>
                          <span className="print:hidden"> · </span>
                          <a href={proj.liveUrl} className="text-blue-700 dark:text-blue-300 underline" target="_blank" rel="noopener noreferrer">Live</a>
                        </>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Languages */}
            <section>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white print:text-black mb-3 pb-2 border-b-2 border-gray-200 dark:border-gray-700 print:border-gray-300 uppercase tracking-wider">Languages</h2>
              <p className="text-gray-700 dark:text-gray-300 print:text-black text-sm leading-relaxed">
                {languages.map((l) => `${l.name} (${l.role})`).join(', ')}.
              </p>
            </section>

            {/* Interests */}
            <section>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white print:text-black mb-3 pb-2 border-b-2 border-gray-200 dark:border-gray-700 print:border-gray-300 uppercase tracking-wider">Interests &amp; Philosophy</h2>
              <p className="text-gray-700 dark:text-gray-300 print:text-black text-sm leading-relaxed">
                {interests.join(', ')}.
              </p>
            </section>

            {/* AI Usage */}
            <section>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white print:text-black mb-3 pb-2 border-b-2 border-gray-200 dark:border-gray-700 print:border-gray-300 uppercase tracking-wider">AI Collaboration Workflow</h2>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 print:text-black text-sm space-y-1">
                {aiUsage.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            {/* Career Direction */}
            <section>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white print:text-black mb-3 pb-2 border-b-2 border-gray-200 dark:border-gray-700 print:border-gray-300 uppercase tracking-wider">Career Direction</h2>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 print:text-black text-sm space-y-1">
                {careerDirection.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
