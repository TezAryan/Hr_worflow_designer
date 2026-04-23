import type { NodeType } from '../types/workflow'

interface NodeConfig {
  label: string
  icon: string
  color: string
  description: string
}

export const NODE_CONFIGS: Record<NodeType, NodeConfig> = {
  start: {
    label: 'Start',
    icon: '▶',
    color: '#22c55e',
    description: 'Workflow entry point',
  },
  task: {
    label: 'Task',
    icon: '☰',
    color: '#3b82f6',
    description: 'Human task step',
  },
  approval: {
    label: 'Approval',
    icon: '✓',
    color: '#f59e0b',
    description: 'Approval required',
  },
  automated: {
    label: 'Automated',
    icon: '⚡',
    color: '#8b5cf6',
    description: 'System triggered',
  },
  end: {
    label: 'End',
    icon: '■',
    color: '#ef4444',
    description: 'Workflow complete',
  },
}

export const getDefaultNodeData = (nodeType: NodeType) => {
  switch (nodeType) {
    case 'start':
      return { nodeType, label: 'Start', title: 'Workflow Start', metadata: [] }
    case 'task':
      return { nodeType, label: 'Task', title: 'New Task', description: '', assignee: '', dueDate: '', customFields: [] }
    case 'approval':
      return { nodeType, label: 'Approval', title: 'Approval Step', approverRole: 'Manager', autoApproveThreshold: 0 }
    case 'automated':
      return { nodeType, label: 'Automated', title: 'Automated Step', actionId: '', actionParams: {} }
    case 'end':
      return { nodeType, label: 'End', title: 'End', endMessage: 'Workflow completed.', showSummary: true }
  }
}