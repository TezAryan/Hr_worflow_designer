import type{ NodeProps } from '@xyflow/react'
import type{ AutomatedNodeData } from '../../types/workflow'
import BaseNode from './BaseNode'

export default function AutomatedNode({ data, selected }: NodeProps) {
  const d = data as unknown as AutomatedNodeData
  return (
    <BaseNode
      nodeType="automated"
      title={d.title || 'Automated'}
      isSelected={selected}
    />
  )
}