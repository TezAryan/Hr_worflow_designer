import type { NodeProps } from '@xyflow/react'
import type { TaskNodeData } from '../../types/workflow'
import BaseNode from './BaseNode'

export default function TaskNode({ data, selected }: NodeProps) {
  const d = data as unknown as TaskNodeData
  return (
    <BaseNode
      nodeType="task"
      title={d.title || 'Task'}
      isSelected={selected}
    />
  )
}