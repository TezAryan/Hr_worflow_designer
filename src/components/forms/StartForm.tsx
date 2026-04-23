import { useWorkflowStore } from '../../store/workflowStore'
import type{ StartNodeData } from '../../types/workflow'

export default function StartForm() {
  const { selectedNode, updateNodeData } = useWorkflowStore()
  const data = selectedNode?.data as unknown as StartNodeData

  const update = (field: string, value: any) => {
    updateNodeData(selectedNode!.id, { [field]: value } as any)
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Title</label>
        <input
          className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-green-500"
          value={data?.title || ''}
          onChange={(e) => update('title', e.target.value)}
        />
      </div>
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Metadata</label>
        {(data?.metadata || []).map((m, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              placeholder="key"
              className="w-1/2 bg-gray-800 border border-gray-600 rounded px-2 py-1 text-xs text-white focus:outline-none"
              value={m.key}
              onChange={(e) => {
                const updated = [...data.metadata]
                updated[i] = { ...updated[i], key: e.target.value }
                update('metadata', updated)
              }}
            />
            <input
              placeholder="value"
              className="w-1/2 bg-gray-800 border border-gray-600 rounded px-2 py-1 text-xs text-white focus:outline-none"
              value={m.value}
              onChange={(e) => {
                const updated = [...data.metadata]
                updated[i] = { ...updated[i], value: e.target.value }
                update('metadata', updated)
              }}
            />
          </div>
        ))}
        <button
          onClick={() => update('metadata', [...(data?.metadata || []), { key: '', value: '' }])}
          className="text-xs text-green-400 hover:text-green-300"
        >
          + Add Metadata
        </button>
      </div>
    </div>
  )
}