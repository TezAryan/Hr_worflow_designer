import { useWorkflowStore } from '../../store/workflowStore'
import type{ ApprovalNodeData } from '../../types/workflow'

const ROLES = ['Manager', 'HRBP', 'Director', 'VP', 'CEO']

export default function ApprovalForm() {
  const { selectedNode, updateNodeData } = useWorkflowStore()
  const data = selectedNode?.data as unknown as ApprovalNodeData

  const update = (field: string, value: any) => {
    updateNodeData(selectedNode!.id, { [field]: value } as any)
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Title</label>
        <input
          className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-yellow-500"
          value={data?.title || ''}
          onChange={(e) => update('title', e.target.value)}
        />
      </div>
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Approver Role</label>
        <select
          className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-yellow-500"
          value={data?.approverRole || 'Manager'}
          onChange={(e) => update('approverRole', e.target.value)}
        >
          {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs text-gray-400 mb-1 block">
          Auto-approve Threshold (days)
        </label>
        <input
          type="number"
          className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-yellow-500"
          value={data?.autoApproveThreshold || 0}
          onChange={(e) => update('autoApproveThreshold', Number(e.target.value))}
        />
      </div>
    </div>
  )
}