import Link from "next/link"

// blank page for one work; description and layout come later
export default function WorkDetailPage() {
  return (
    <main className="min-h-screen bg-white p-6">
      <Link href="/work" className="text-sm text-black">
        ← work
      </Link>
    </main>
  )
}