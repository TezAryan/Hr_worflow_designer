import { useEffect, useState } from 'react'
import { useWorkflowStore } from '../../store/workflowStore'
import type { AutomatedNodeData, AutomationAction } from '../../types/workflow'
import  { getAutomations } from '../../api/mockApi'

export default function AutomatedForm() {
  const { selectedNode, updateNodeData } = useWorkflowStore()
  const data = selectedNode?.data as unknown as AutomatedNodeData
  const [actions, setActions] = useState<AutomationAction[]>([])

  useEffect(() => {
    getAutomations().then(setActions)
  }, [])

  const update = (field: string, value: any) => {
    updateNodeData(selectedNode!.id, { [field]: value } as any)
  }

  const selectedAction = actions.find((a) => a.id === data?.actionId)

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Title</label>
        <input
          className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
          value={data?.title || ''}
          onChange={(e) => update('title', e.target.value)}
        />
      </div>
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Action</label>
        <select
          className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
          value={data?.actionId || ''}
          onChange={(e) => {
            update('actionId', e.target.value)
            update('actionParams', {})
          }}
        >
          <option value="">Select an action...</option>
          {actions.map((a) => (
            <option key={a.id} value={a.id}>{a.label}</option>
          ))}
        </select>
      </div>
      {selectedAction && (
        <div>
          <label className="text-xs text-gray-400 mb-2 block">Parameters</label>
          {selectedAction.params.map((param) => (
            <div key={param} className="mb-2">
              <label className="text-xs text-gray-500 mb-1 block capitalize">{param}</label>
              <input
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
                value={data?.actionParams?.[param] || ''}
                onChange={(e) =>
                  update('actionParams', { ...data.actionParams, [param]: e.target.value })
                }
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}