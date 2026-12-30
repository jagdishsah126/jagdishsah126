import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-5 py-32 text-center">
      <p className="text-blue-700 dark:text-blue-300 font-semibold">Error 404</p>
      <h1 className="my-4 text-4xl font-bold">Page not found</h1>
      <p className="mb-8">This link may be out of date. Try the project directory or head back home.</p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link className="action" href="/portfolio">
          Explore projects
        </Link>
        <Link className="action outline-action" href="/">
          Home
        </Link>
      </div>
    </main>
  )
}
