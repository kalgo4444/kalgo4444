import Link from "next/link"

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 py-8 text-center">
      <h1 className="text-4xl font-medium tracking-tight">404</h1>
      <p>This page could not be found.</p>
      <Link
        href="/"
        className="rounded-full border border-current/40 px-5 py-3 transition hover:border-current/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current active:bg-current/10"
      >
        Home
      </Link>
    </main>
  )
}
