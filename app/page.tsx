import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">Scriban Agent Builder</h1>
        <p className="text-lg text-gray-600 mb-8">
          Create AI agents visually with our drag-and-drop interface powered by LangChain and LangGraph.
        </p>
        <Link
          href="/builder"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
        >
          Start Building Agents
        </Link>
      </div>
    </main>
  )
}