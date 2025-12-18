# App Graph Builder (ReactFlow Canvas)

This repo contains my implementation of the **“App Graph Builder”** take‑home task.

Goal: recreate the **top bar + left rail + right app panel + dotted ReactFlow canvas** layout, wire it with **mock APIs** (MSW), manage UI state via **Zustand**, and keep everything **strictly typed** with TypeScript.

> Note (simple + honest): I focused on correctness and clean separation (layout vs canvas vs inspector vs data/state). The UI is aligned to the screenshot structure, not pixel-perfect.

---

## What’s Implemented (SRS Checklist)

### Layout
- ✅ Top bar with brand + actions (Fit View + placeholders)
- ✅ Left rail (icon style, static)
- ✅ Right panel split into Apps list + Node Inspector
- ✅ Center canvas with **dotted background** (ReactFlow Background: dots)

### Responsive requirement
- ✅ On small screens, the right panel becomes a **slide-over drawer**
- ✅ Drawer open/close is controlled by Zustand (`isMobilePanelOpen`)

### ReactFlow basics
- ✅ Graph renders with **3 nodes + 2 edges** (per mock graph)
- ✅ Drag nodes
- ✅ Select node on click
- ✅ Delete selected node with **Delete / Backspace**
- ✅ Zoom + pan (default)
- ✅ Fit view on initial load (`fitView`) + **Fit View button**
- ✅ Dotted background + Controls + MiniMap

### Service Node Inspector (right panel)
- ✅ Status pill/badge (Healthy / Degraded / Down)
- ✅ Tabs: **Config** and **Runtime**
- ✅ Slider + numeric input synced (CPU 0–100) and persisted to selected node data
- ✅ Editable node name + description

### TanStack Query + Mock APIs
- ✅ `GET /api/apps` (apps list)
- ✅ `GET /api/apps/:appId/graph` (nodes + edges)
- ✅ Loading states
- ✅ Error state (see “How to test error state” below)
- ✅ Caching via TanStack Query (5 min `staleTime`, no refetch-on-focus)

### Zustand (UI/app state)
- ✅ `selectedAppId`
- ✅ `selectedNodeId`
- ✅ `isMobilePanelOpen`
- ✅ `activeInspectorTab`

### TypeScript + linting + scripts
- ✅ TypeScript `strict: true`
- ✅ ESLint configured
- ✅ Scripts: `dev`, `build`, `preview`, `lint`, `typecheck`

---

## Tech Stack

- React + Vite
- TypeScript (strict)
- ReactFlow (`@xyflow/react`)
- shadcn/ui (Radix UI + Tailwind)
- TanStack Query
- Zustand
- MSW (Mock Service Worker)

---

## Setup (Local)

### Prerequisites
- Node.js 18+
- npm

### Install & run

```bash
npm install
npm run dev
```

App runs at: `http://localhost:5173`

---

## Scripts

```bash
npm run dev       # start Vite dev server
npm run build     # typecheck (tsc) + vite build
npm run preview   # preview production build
npm run lint      # eslint
npm run typecheck # tsc --noEmit
```

---

## How to Use (Quick Walkthrough)

1) **Select an app** from the right panel → graph loads from `/api/apps/:appId/graph`.

2) On the canvas:
- Drag nodes
- Click a node to select it
- Press **Delete/Backspace** to delete selected node
- Zoom/pan normally
- Use **Fit View** from the top bar

3) **Inspector (right panel)**
- Opens when a node is selected
- Config tab:
  - Edit name + description
  - Change CPU via slider or number input (both stay synced)
  - Changes persist into ReactFlow node `data`
- Runtime tab:
  - Shows status, node id, node type, and position

4) **Mobile drawer**
- On small screens, tap the menu icon in the top bar to open the panel drawer.

---

## Mock API Details (MSW)

This project has **no real backend**. To keep the deployed app working, MSW is enabled by default in both dev and production builds.

Disable MSW (only if you replace `/api/*` with a real backend):

```bash
# Windows PowerShell
$env:VITE_ENABLE_MSW="false"; npm run dev

# Or set it in your hosting provider's env vars
```

Endpoints:
- `GET /api/apps` → list of apps
- `GET /api/apps/:appId/graph` → `{ nodes, edges }`

Latency simulation:
- Apps: ~500ms
- Graph: ~700ms

How to test error state:
- Handler returns `500` only when `appId === "error-test"`.
- The UI does not include an “error-test” app by default, so to see the error UI you can either:
  - temporarily add `{ id: "error-test", ... }` into the apps list in the mock handler, or
  - set `selectedAppId` to `error-test` via devtools.

---

## State Management Notes

I intentionally kept state split like this:

- **Server state** (apps + graph) → TanStack Query
- **UI state** (selected ids, drawer open, active tab) → Zustand
- **Canvas state** (actual nodes/edges) → ReactFlow internal state (`useNodesState` / `useEdgesState`)

Zustand store shape:
- `selectedAppId: string | null`
- `selectedNodeId: string | null`
- `isMobilePanelOpen: boolean`
- `activeInspectorTab: string` (defaults to `config`)

---

## Project Structure

```txt
src/
  components/
    canvas/
      FlowCanvas.tsx      # ReactFlow canvas + selection + deletion + background
      ServiceNode.tsx     # custom node UI
    layout/
      TopBar.tsx          # Fit View + Add/Delete node + mobile drawer trigger
      LeftRail.tsx        # static icon rail
      RightPanel.tsx      # desktop panel + mobile drawer
      AppsList.tsx        # app selector list (with search UI)
      NodeInspector.tsx   # inspector tabs + form controls
    ui/                   # shadcn/ui primitives
  hooks/
    useApi.ts             # TanStack Query hooks
  mocks/
    browser.ts            # MSW worker setup
    handlers.ts           # mock endpoints + in-memory data
  store/
    appStore.ts           # Zustand store
  types/
    index.ts              # shared TS types
  main.tsx                # QueryClient + MSW bootstrapping
  App.tsx                 # layout composition
```

---

## Key Decisions (Short)

- **MSW** chosen to keep API mocking realistic (network layer stays “real”).
- **Zustand** only for UI state so we don’t over-store derived data.
- **Inspector edits** call `reactFlow.setNodes(...)` so updates persist directly in the ReactFlow node model.
- **Strict TS** enabled from day one to keep node `data` consistent.

---

## Known Limitations / Trade-offs

- Mock data is in-memory; refresh resets everything.
- Not every app in the apps list has a unique graph mock yet (unknown ids fall back to the default graph).
- The top bar title is currently static (not tied to the selected app).
- The `+` button in the Apps search bar is UI-only (no create-app flow).
- Service node renders an AWS logo via external URL (hotlink) which is fine for a take-home demo but not ideal for production.

---

## Extra (Nice-to-have) Already Included

These are beyond the strict minimum SRS, but kept lightweight:
- “Add Node” button in the top bar (creates a new service node)
- MiniMap + Controls styling
- Extra inspector fields (memory/disk/region)

---

## If I Had More Time

- Persist graph changes per app (localStorage or backend)
- Add a proper “simulate error” toggle UI for MSW
- Make top bar title reflect selected app
- Add node type variants (Service vs DB)

