import { useState } from 'react'
import { useWorkflowStore } from '../../store/workflowStore'
import { simulateWorkflow } from '../../api/mockApi'
import type { SimulationResult } from '../../types/workflow'
import { NODE_CONFIGS } from '../../utils/NodeConfigs'

export default function SimulationPanel() {
  const { nodes, edges } = useWorkflowStore()
  const [result, setResult] = useState<SimulationResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

  const validate = () => {
    const errors: string[] = []
    const hasStart = nodes.some((n) => n.type === 'start')
    const hasEnd = nodes.some((n) => n.type === 'end')
    if (!hasStart) errors.push('Workflow must have a Start node')
    if (!hasEnd) errors.push('Workflow must have an End node')
    if (nodes.length < 2) errors.push('Add at least 2 nodes to simulate')
    return errors
  }

  const run = async () => {
    const errors = validate()
    if (errors.length > 0) {
      setResult({ success: false, steps: [], errors })
      setOpen(true)
      return
    }
    setLoading(true)
    setOpen(true)
    const res = await simulateWorkflow({ nodes, edges })
    setResult(res)
    setLoading(false)
  }

  const statusColors = {
    success: 'text-green-400 border-green-700 bg-green-900/20',
    warning: 'text-yellow-400 border-yellow-700 bg-yellow-900/20',
    error: 'text-red-400 border-red-700 bg-red-900/20',
  }

  const statusIcons = { success: '✓', warning: '⚠', error: '✕' }

  return (
    <>
      {/* Trigger button — sits in top bar */}
      <button
        onClick={run}
        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-lg transition-colors"
      >
        ▶ Run Simulation
      </button>

      {/* Modal overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl w-[520px] max-h-[80vh] flex flex-col shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
              <h2 className="text-white font-bold text-base">Workflow Simulation</h2>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-white text-xl leading-none"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {loading && (
                <div className="flex flex-col items-center justify-center py-12 gap-3">
                  <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                  <p className="text-gray-400 text-sm">Running simulation...</p>
                </div>
              )}

              {!loading && result && (
                <>
                  {/* Errors */}
                  {result.errors.length > 0 && (
                    <div className="mb-4 p-3 bg-red-900/30 border border-red-700 rounded-lg">
                      {result.errors.map((e, i) => (
                        <p key={i} className="text-red-400 text-sm">✕ {e}</p>
                      ))}
                    </div>
                  )}

                  {/* Steps */}
                  {result.steps.length > 0 && (
                    <div className="flex flex-col gap-3">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                        Execution Log — {result.steps.length} steps
                      </p>
                      {result.steps.map((step, i) => {
                        const config = NODE_CONFIGS[step.nodeType]
                        return (
                          <div
                            key={step.nodeId}
                            className={`flex items-start gap-3 p-3 rounded-lg border ${statusColors[step.status]}`}
                          >
                            <span className="text-lg mt-0.5">{config.icon}</span>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-white">
                                  {i + 1}. {step.label}
                                </span>
                                <span className="text-xs font-bold">
                                  {statusIcons[step.status]}
                                </span>
                              </div>
                              <p className="text-xs mt-0.5 opacity-80">{step.message}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  {/* Summary */}
                  <div className={`mt-4 p-3 rounded-lg text-sm font-semibold text-center ${
                    result.success
                      ? 'bg-green-900/30 border border-green-700 text-green-400'
                      : 'bg-red-900/30 border border-red-700 text-red-400'
                  }`}>
                    {result.success
                      ? '✓ Workflow completed successfully'
                      : '✕ Simulation failed — fix the errors above'}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}