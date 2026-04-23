import type { AutomationAction, SimulationResult } from '../types/workflow'

const AUTOMATIONS: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'notify_slack', label: 'Notify Slack', params: ['channel', 'message'] },
  { id: 'create_ticket', label: 'Create Ticket', params: ['title', 'priority'] },
]

export const getAutomations = async (): Promise<AutomationAction[]> => {
  await new Promise((r) => setTimeout(r, 300))
  return AUTOMATIONS
}

export const simulateWorkflow = async (workflow: any): Promise<SimulationResult> => {
  await new Promise((r) => setTimeout(r, 800))
  const steps = workflow.nodes.map((node: any) => ({
    nodeId: node.id,
    nodeType: node.type,
    label: node.data?.title || node.data?.endMessage || node.type,
    status: 'success',
    message: `Node "${node.data?.title || node.type}" executed successfully`,
  }))
  return { success: true, steps, errors: [] }
}