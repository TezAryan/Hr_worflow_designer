# HR Workflow Designer

A visual drag-and-drop HR workflow builder built as a frontend internship assignment for Tredence Analytics.

---

## How to Run

```bash
git clone https://github.com/YOUR_USERNAME/hr-workflow-designer.git
cd hr-workflow-designer
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

---

## Architecture
src/
├── components/
│   ├── canvas/         # React Flow canvas + TopBar
│   ├── nodes/          # 5 custom node renderers (BaseNode + per-type)
│   ├── forms/          # Edit forms per node type (NodeEditPanel + 5 forms)
│   ├── sidebar/        # Draggable node palette
│   └── simulation/     # Workflow test/run modal
├── store/              # Zustand global state (nodes, edges, selectedNode)
├── api/                # Mock API — getAutomations(), simulateWorkflow()
├── types/              # TypeScript interfaces for all node data shapes
└── utils/              # NODE_CONFIGS, getDefaultNodeData

---

## Design Decisions

**1. Zustand over Context**
The workflow state (nodes, edges, selected node) is shared across the canvas, sidebar, edit panel, and simulation panel. Zustand gives a flat, predictable store without prop drilling or wrapper hell — and makes it straightforward to add undo/redo later via middleware.

**2. Discriminated union for node data**
Each node type has its own TypeScript interface (`StartNodeData`, `TaskNodeData`, `ApprovalNodeData`, `AutomatedNodeData`, `EndNodeData`) unified under a `WorkflowNodeData` discriminated union. This means every form component gets full type safety, and adding a new node type in the future only requires a new interface + form — no changes to existing components.

**3. Mock API as a real module**
The mock API lives in `src/api/mockApi.ts` with real async delays, simulating actual network latency. Swapping in a real backend later only requires changing that one file — all consumers already call `getAutomations()` and `simulateWorkflow()` through the same interface.

**4. BaseNode as a single source of truth for node rendering**
All 5 node types share one `BaseNode` renderer that reads its color, icon, and label from `NODE_CONFIGS`. Adding a 6th node type requires zero changes to `BaseNode` — just a new entry in the config object.

**5. NodeEditPanel as a form router**
`NodeEditPanel` renders the correct form by switching on `data.nodeType`. Each form is fully isolated and only knows about its own fields. This means the form system is open for extension — a new node type gets a new form file, and one new `case` in the switch.

---

## What I Completed

- [x] Drag-and-drop canvas using React Flow
- [x] All 5 node types with custom visual renderers (Start, Task, Approval, Automated, End)
- [x] Click-to-edit side panel with type-specific forms and live node updates
- [x] Delete node button in edit panel (also removes connected edges)
- [x] Click-to-delete edges on canvas
- [x] Mock API — `GET /automations` returns action list, `POST /simulate` returns execution log
- [x] Automated node form dynamically loads actions from mock API and renders their parameters
- [x] Simulation panel with loading state, step-by-step execution log, and color-coded results
- [x] Pre-simulation validation (warns if Start or End node is missing)
- [x] MiniMap, zoom controls, drag-to-pan, grid background
- [x] Full TypeScript coverage across all components, store, and API layer

---

## What I Would Add With More Time

**Features**
- **Persistent storage** — save and load workflows from localStorage or a REST backend
- **Edge labels** — label connections (e.g. "Approved", "Rejected") to support conditional branching logic
- **Undo / Redo** — Zustand's middleware layer makes this straightforward to add
- **Export to JSON** — download the full workflow definition for use in other systems
- **Drag-to-reorder** nodes in the sidebar palette

**Code Quality**
- **Form validation** — highlight required empty fields before simulation runs, with inline error messages using react-hook-form's error state
- **Unit tests** — the Zustand store actions and `getDefaultNodeData` utility are pure functions, easy to cover with Vitest + React Testing Library
- **Error boundaries** — wrap the canvas and edit panel so one broken node doesn't crash the whole app

**Production Readiness**
- **Real backend** — replace `mockApi.ts` with actual REST or GraphQL calls; the consumer interface is already fully decoupled
- **Auth layer** — role-based access so only certain roles can approve or trigger automated steps
- **Optimistic updates** — update the UI immediately and roll back on API failure

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React + Vite | App framework and dev server |
| TypeScript | Type safety across all layers |
| React Flow (@xyflow/react) | Drag-and-drop canvas |
| Zustand | Global state management |
| Tailwind CSS v3 | Styling |
| react-hook-form | Form state handling |
| uuid | Unique node ID generation |