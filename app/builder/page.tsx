import { AgentCanvas } from '@/components/AgentCanvas'

export default function BuilderPage() {
  return (
    <div className="h-screen flex flex-col">
      <header className="bg-white border-b px-6 py-4">
        <h1 className="text-xl font-semibold">Agent Builder</h1>
      </header>
      <div className="flex-1">
        <AgentCanvas />
      </div>
    </div>
  )
}