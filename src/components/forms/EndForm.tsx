import { useWorkflowStore } from '../../store/workflowStore'
import type { EndNodeData } from '../../types/workflow'

export default function EndForm() {
  const { selectedNode, updateNodeData } = useWorkflowStore()
  const data = selectedNode?.data as unknown as EndNodeData

  const update = (field: string, value: any) => {
    updateNodeData(selectedNode!.id, { [field]: value } as any)
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label className="text-xs text-gray-400 mb-1 block">End Message</label>
        <textarea
          className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-red-500 resize-none"
          rows={3}
          value={data?.endMessage || ''}
          onChange={(e) => update('endMessage', e.target.value)}
        />
      </div>
      <div className="flex items-center justify-between">
        <label className="text-xs text-gray-400">Show Summary</label>
        <button
          onClick={() => update('showSummary', !data?.showSummary)}
          className={`w-10 h-5 rounded-full transition-colors ${
            data?.showSummary ? 'bg-red-500' : 'bg-gray-600'
          }`}
        >
          <div className={`w-4 h-4 bg-white rounded-full mx-auto transition-transform ${
            data?.showSummary ? 'translate-x-2' : '-translate-x-2'
          }`} />
        </button>
      </div>
    </div>
  )
}