import { useWorkflowStore } from '../../store/workflowStore'
import type { TaskNodeData } from '../../types/workflow'

export default function TaskForm() {
  const { selectedNode, updateNodeData } = useWorkflowStore()
  const data = selectedNode?.data as unknown as TaskNodeData

  const update = (field: string, value: any) => {
    updateNodeData(selectedNode!.id, { [field]: value } as any)
  }

  return (
    <div className="flex flex-col gap-4">
      {[
        { label: 'Title', field: 'title' },
        { label: 'Description', field: 'description' },
        { label: 'Assignee', field: 'assignee' },
        { label: 'Due Date', field: 'dueDate', type: 'date' },
      ].map(({ label, field, type }) => (
        <div key={field}>
          <label className="text-xs text-gray-400 mb-1 block">{label}</label>
          <input
            type={type || 'text'}
            className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            value={(data as any)?.[field] || ''}
            onChange={(e) => update(field, e.target.value)}
          />
        </div>
      ))}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Custom Fields</label>
        {(data?.customFields || []).map((f, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              placeholder="key"
              className="w-1/2 bg-gray-800 border border-gray-600 rounded px-2 py-1 text-xs text-white focus:outline-none"
              value={f.key}
              onChange={(e) => {
                const updated = [...data.customFields]
                updated[i] = { ...updated[i], key: e.target.value }
                update('customFields', updated)
              }}
            />
            <input
              placeholder="value"
              className="w-1/2 bg-gray-800 border border-gray-600 rounded px-2 py-1 text-xs text-white focus:outline-none"
              value={f.value}
              onChange={(e) => {
                const updated = [...data.customFields]
                updated[i] = { ...updated[i], value: e.target.value }
                update('customFields', updated)
              }}
            />
          </div>
        ))}
        <button
          onClick={() => update('customFields', [...(data?.customFields || []), { key: '', value: '' }])}
          className="text-xs text-blue-400 hover:text-blue-300"
        >
          + Add Field
        </button>
      </div>
    </div>
  )
}