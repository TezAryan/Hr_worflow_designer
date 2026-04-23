import { Handle, Position } from '@xyflow/react'
import { NODE_CONFIGS } from '../../utils/NodeConfigs'
import type{ NodeType } from '../../types/workflow'

interface BaseNodeProps {
  nodeType: NodeType
  title: string
  isSelected?: boolean
  hasTopHandle?: boolean
  hasBottomHandle?: boolean
}

export default function BaseNode({
  nodeType,
  title,
  isSelected,
  hasTopHandle = true,
  hasBottomHandle = true,
}: BaseNodeProps) {
  const config = NODE_CONFIGS[nodeType]

  return (
    <div
      className={`min-w-[160px] rounded-xl border-2 bg-gray-800 shadow-lg transition-all ${
        isSelected ? 'border-white shadow-white/20' : 'border-gray-600'
      }`}
      style={{ borderTopColor: config.color, borderTopWidth: 4 }}
    >
      {hasTopHandle && (
        <Handle
          type="target"
          position={Position.Top}
          className="w-3 h-3 bg-gray-400 border-2 border-gray-600"
        />
      )}

      <div className="px-4 py-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-base">{config.icon}</span>
          <span
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: config.color }}
          >
            {config.label}
          </span>
        </div>
        <p className="text-sm font-medium text-white truncate max-w-[140px]">
          {title}
        </p>
      </div>

      {hasBottomHandle && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-3 h-3 bg-gray-400 border-2 border-gray-600"
        />
      )}
    </div>
  )
}