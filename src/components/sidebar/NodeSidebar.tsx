import { NODE_CONFIGS } from '../../utils/NodeConfigs'

export default function NodeSidebar() {
  const onDragStart = (e: React.DragEvent, nodeType: string) => {
    e.dataTransfer.setData('nodeType', nodeType)
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <aside className="w-56 bg-gray-900 border-r border-gray-700 p-4 flex flex-col gap-3">
      <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
        Node Types
      </h2>
      {Object.entries(NODE_CONFIGS).map(([type, config]) => (
        <div
          key={type}
          draggable
          onDragStart={(e) => onDragStart(e, type)}
          className="flex items-center gap-3 p-3 rounded-lg cursor-grab active:cursor-grabbing border border-gray-700 hover:border-gray-500 hover:bg-gray-800 transition-all"
          style={{ borderLeftColor: config.color, borderLeftWidth: 3 }}
        >
          <span className="text-lg">{config.icon}</span>
          <div>
            <p className="text-sm font-medium text-gray-200">{config.label}</p>
            <p className="text-xs text-gray-500">{config.description}</p>
          </div>
        </div>
      ))}
    </aside>
  )
}