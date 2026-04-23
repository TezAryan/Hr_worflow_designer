import SimulationPanel from '../simulation/SimulationPanel'

export default function TopBar() {
  return (
    <div className="h-12 bg-gray-900 border-b border-gray-700 flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-2">
        <span className="text-indigo-400 font-bold text-sm tracking-wide">
          HR Workflow Designer
        </span>
        <span className="text-gray-600 text-xs">— Tredence Analytics</span>
      </div>
      <SimulationPanel />
    </div>
  )
}