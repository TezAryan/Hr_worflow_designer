// The 5 node types in our system
export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end'

// Base data every node shares
export interface BaseNodeData {
  label: string
  nodeType: NodeType
}

// Each node type has its own data shape
export interface StartNodeData extends BaseNodeData {
  nodeType: 'start'
  title: string
  metadata: { key: string; value: string }[]
}

export interface TaskNodeData extends BaseNodeData {
  nodeType: 'task'
  title: string
  description: string
  assignee: string
  dueDate: string
  customFields: { key: string; value: string }[]
}

export interface ApprovalNodeData extends BaseNodeData {
  nodeType: 'approval'
  title: string
  approverRole: string
  autoApproveThreshold: number
}

export interface AutomatedNodeData extends BaseNodeData {
  nodeType: 'automated'
  title: string
  actionId: string
  actionParams: Record<string, string>
}

export interface EndNodeData extends BaseNodeData {
  nodeType: 'end'
  endMessage: string
  showSummary: boolean
}

// Union type — a node's data is ONE of the above
export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData

// Mock API types
export interface AutomationAction {
  id: string
  label: string
  params: string[]
}

// Simulation types
export interface SimulationStep {
  nodeId: string
  nodeType: NodeType
  label: string
  status: 'success' | 'warning' | 'error'
  message: string
}

export interface SimulationResult {
  success: boolean
  steps: SimulationStep[]
  errors: string[]
}