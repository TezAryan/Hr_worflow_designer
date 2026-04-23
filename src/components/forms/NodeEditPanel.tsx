import { useWorkflowStore } from '../../store/workflowStore'
import StartForm from './StartForm'
import TaskForm from './TaskForm'
import ApprovalForm from './ApprovalForm'
import AutomatedForm from './AutomatedForm'
import EndForm from './EndForm'
import type { WorkflowNodeData } from '../../types/workflow'

export default function NodeEditPanel() {
  const { selectedNode, updateNodeData, deleteNode } = useWorkflowStore()

  if (!selectedNode) return (
    <div className="w-72 bg-gray-900 border-l border-gray-700 p-6 flex items-center justify-center">
      <p className="text-gray-500 text-sm text-center">
        Click a node to edit its properties
      </p>
    </div>
  )

  const data = selectedNode.data as unknown as WorkflowNodeData

  const renderForm = () => {
    switch (data.nodeType) {
      case 'start': return <StartForm />
      case 'task': return <TaskForm />
      case 'approval': return <ApprovalForm />
      case 'automated': return <AutomatedForm />
      case 'end': return <EndForm />
    }
  }

  return (
    <div className="w-72 bg-gray-900 border-l border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        <h3 className="font-semibold text-white text-sm">Edit Node</h3>
        <button
          onClick={() => deleteNode(selectedNode.id)}
          className="text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded hover:bg-red-900/20"
        >
          Delete
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {renderForm()}
      </div>
    </div>
  )
}