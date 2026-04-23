import type { NodeProps } from '@xyflow/react'
import type{ EndNodeData } from '../../types/workflow'
import BaseNode from './BaseNode'

export default function EndNode({ data, selected }: NodeProps) {
  const d = data as unknown as EndNodeData
  return (
    <BaseNode
      nodeType="end"
      title={d.endMessage || 'End'}
      isSelected={selected}
      hasBottomHandle={false}
    />
  )
}