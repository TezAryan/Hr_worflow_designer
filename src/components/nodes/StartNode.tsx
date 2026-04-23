import type { NodeProps } from '@xyflow/react'
import { useWorkflowStore } from '../../store/workflowStore'
import type{ StartNodeData } from '../../types/workflow'
import BaseNode from './BaseNode'

export default function StartNode({ id, data, selected }: NodeProps) {
  const d = data as unknown as StartNodeData
  return (
    <BaseNode
      nodeType="start"
      title={d.title || 'Start'}
      isSelected={selected}
      hasTopHandle={false}
    />
  )
}