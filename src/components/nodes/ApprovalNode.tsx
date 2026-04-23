import type { NodeProps } from '@xyflow/react'
import type{ ApprovalNodeData } from '../../types/workflow'
import BaseNode from './BaseNode'

export default function ApprovalNode({ data, selected }: NodeProps) {
  const d = data as unknown as ApprovalNodeData
  return (
    <BaseNode
      nodeType="approval"
      title={d.title || 'Approval'}
      isSelected={selected}
    />
  )
}