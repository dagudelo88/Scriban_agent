'use client'

import ReactFlow from 'react-flow-renderer'
import 'react-flow-renderer/dist/style.css'

export function AgentCanvas() {
  return (
    <div className="h-full w-full">
      <ReactFlow nodes={[]} edges={[]} />
    </div>
  )
}