import { useCallback, useRef } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  applyNodeChanges,
  applyEdgeChanges,
  useReactFlow,
} from '@xyflow/react'
import type { NodeTypes} from '@xyflow/react'  
import '@xyflow/react/dist/style.css'
import { v4 as uuid } from 'uuid'
import { useWorkflowStore } from '../../store/workflowStore'
import type { NodeType } from '../../types/workflow'
import  { getDefaultNodeData } from '../../utils/NodeConfigs'
import StartNode from '../nodes/StartNode'
import TaskNode from '../nodes/TaskNode'
import ApprovalNode from '../nodes/ApprovalNode'
import AutomatedNode from '../nodes/AutomatedNode'
import EndNode from '../nodes/EndNode'

// We'll add custom nodes here in Phase 4
const nodeTypes: NodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
}

export default function WorkflowCanvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const { screenToFlowPosition } = useReactFlow()

  const {
    nodes, edges,
    setNodes, setEdges,
    onConnect, addNode,
    setSelectedNode, deleteEdge,
  } = useWorkflowStore()

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      const nodeType = e.dataTransfer.getData('nodeType') as NodeType
      if (!nodeType) return

      const position = screenToFlowPosition({ x: e.clientX, y: e.clientY })

      const newNode = {
        id: uuid(),
        type: nodeType,
        position,
        data: getDefaultNodeData(nodeType),
      }

      addNode(newNode as any)
    },
    [screenToFlowPosition, addNode]
  )

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  return (
    <div ref={reactFlowWrapper} className="flex-1 h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={(changes) => setNodes(applyNodeChanges(changes, nodes) as any)}
        onEdgesChange={(changes) => setEdges(applyEdgeChanges(changes, edges))}
        onConnect={onConnect}
        onNodeClick={(_, node) => setSelectedNode(node as any)}
        onPaneClick={() => setSelectedNode(null)}
        onEdgeClick={(_, edge) => deleteEdge(edge.id)}
        
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
      >
        <Background color="#374151" gap={16} />
        <Controls />
        <MiniMap
          nodeColor="#4b5563"
          maskColor="rgba(0,0,0,0.6)"
          style={{ background: '#111827' }}
        />
      </ReactFlow>
    </div>
  )
}