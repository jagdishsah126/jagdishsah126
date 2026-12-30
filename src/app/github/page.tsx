import GitHubCard from '@/components/github/GitHubCard'
import { githubProfiles } from '@/data/github-profiles'

export default function GithubPage() {
  return (
    <main className="min-h-screen py-12 md:py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">GitHub profiles</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          I use {githubProfiles.length} accounts to separate my main projects, coursework, market research
          and AI experiments.
        </p>
      </div>
      <div className="grid md:grid-cols-2 items-start gap-6">
        {githubProfiles.map((p) => (
          <GitHubCard key={p.username} profile={p} />
        ))}
      </div>
    </main>
  )
}
