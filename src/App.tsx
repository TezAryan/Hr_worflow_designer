import { ReactFlowProvider } from '@xyflow/react'
import NodeSidebar from './components/sidebar/NodeSidebar'
import WorkflowCanvas from './components/canvas/WorkflowCanvas'
import NodeEditPanel from './components/forms/NodeEditPanel'
import TopBar from './components/canvas/TopBar'

export default function App() {
  return (
    <ReactFlowProvider>
      <div className="w-screen h-screen flex flex-col bg-gray-950 text-white overflow-hidden">
        <TopBar />
        <div className="flex flex-1 overflow-hidden">
          <NodeSidebar />
          <WorkflowCanvas />
          <NodeEditPanel />
        </div>
      </div>
    </ReactFlowProvider>
  )
}