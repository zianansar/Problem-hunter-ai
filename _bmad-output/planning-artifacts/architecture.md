---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
inputDocuments: [
  'E:/AntiGravity Projects/ProblemHunter AI/_bmad-output/planning-artifacts/prd.md',
  'E:/AntiGravity Projects/ProblemHunter AI/_bmad-output/planning-artifacts/ux-design-specification.md',
  'E:/AntiGravity Projects/ProblemHunter AI/_bmad-output/planning-artifacts/research/technical-problemhunter-platform-chameleon-research-2026-01-29.md',
  'E:/AntiGravity Projects/ProblemHunter AI/docs/index.md',
  'E:/AntiGravity Projects/ProblemHunter AI/docs/project-overview.md',
  'E:/AntiGravity Projects/ProblemHunter AI/docs/source-tree-analysis.md'
]
workflowType: 'architecture'
project_name: 'ProblemHunter AI'
user_name: 'Zian'
date: '2026-01-29'
lastStep: 8
status: 'complete'
completedAt: '2026-01-29'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
- **Problem Discovery:** Scrape/Analyze social posts (LinkedIn/Reddit/Twitter) to extract problems.
- **Workflow Generation:** Generate valid n8n workflow JSON with complexity metrics (nodes, connections) using Multi-Provider AI (Groq/OpenAI/Anthropic).
- **Content Generation:** Sequential generation of LinkedIn and Facebook posts based on the workflow.
- **Persistence:** Local storage of generated assets and history via `tauri-plugin-store`.
- **Settings:** Management of multiple API keys and user preferences.

**Non-Functional Requirements:**
- **Performance:** Instant feedback for copy actions; transparent loading states for AI generation.
- **Security:** Secure storage of API keys; local-only data residence.
- **Reliability:** Valid n8n JSON output is critical (must work on copy-paste).
- **Usability:** "Zero-thinking" workflow; Dark mode professional aesthetic.

**Scale & Complexity:**
- Primary domain: Desktop Application (Tauri 2.0 / React 19)
- Complexity level: Medium (Integration-heavy, State-dependent)
- Estimated architectural components: ~12 (Views, Stores, Rust Commands, AI Services)

### Architectural Strategy (Derived from Algorithm Olympics)
**Winner: Hybrid "Smart Shell" Pattern**
- **Boundary Decision:** UI State (Zustand) orchestrates *when* things happen; Rust Backend (Tauri Commands) executes *how* they happen.
- **Security Constraint:** API Keys and raw prompt manipulation regarding secrets MUST reside in Rust.
- **Performance Constraint:** Heavy JSON parsing for n8n workflows MUST happen in Rust threads (not blocking JS main thread).

### State Persistence Strategy (Tree of Thoughts Selection)
**Selected Pattern: "Persistent Draft" (File-System Backed)**
- **Mechanism:** Single `current_draft.json` managed by `tauri-plugin-store`.
- **Behavior:** Reactive Auto-save on every generation step (Workflow -> Posts).
- **Recovery:** App startup checks for `current_draft.json` to restore exact state (including un-copied outputs).
- **State Model:**
  ```typescript
  interface SessionState {
    currentProblem: Problem | null;
    generatedWorkflow: N8nJSON | null; // Persisted immediately
    generatedPosts: { linkedin: string; facebook: string } | null;
    step: 'discovery' | 'workflow' | 'posts';
  }
  ```

### Critical Risk Register & Mitigations
| Risk                 | Category  | Architectural Mitigation                                          |
| :------------------- | :-------- | :---------------------------------------------------------------- |
| **Token Cost Shock** | Business  | Pre-flight cost estimation & Daily Caps in `SettingsStore`        |
| **n8n Schema Drift** | Technical | Version-pinned JSON templates; Core-node focus                    |
| **Context Loss**     | UX        | Aggressive state persistence to `tauri-plugin-store`              |
| **Clipboard Errors** | UX        | Explicit, non-blocking Toasts with "Target Platform" confirmation |

### Technical Constraints & Dependencies
- **Tauri Architecture:** Strict separation of Frontend (UI) and Backend (Logic/FS).
- **AI Dependencies:** Rate limits and costs of 3rd party providers (Groq, OpenAI, Anthropic).
- **n8n Compatibility:** Generated JSON must match specific n8n schema versions.
- **OS Integration:** Clipboard access and Window management are critical.

### Cross-Cutting Concerns Identified
1. **AI Service Layer:** Unified interface for multiple providers with fallback/retry logic.
2. **State Management:** Global sync between Views (Search → Results → Workflow) and Windows.
3. **Error Handling:** Graceful failures for expensive API calls.
4. **Theme/UI System:** Consistent "Claude Code" inspired dark theme across all views.

## Starter Template Evaluation

### Primary Technology Domain
Desktop Application (Tauri 2.0 / React 19 / TypeScript 5.8)

### Starter Options Considered

1.  **Strict Boilerplate:** `create-tauri-app` (Official)
    *   *Pros:* Cleanest slate, latest official dependencies (Tauri 2.0.0-rc), zero bloat, total control for "Smart Shell" pattern.
    *   *Cons:* Requires manual setup of Shadcn UI, Zustand, and directory structure.
    *   *Verdict:* **Selected.** Matches architectural need for custom control.

2.  **Community Template:** `tauri-shadcn-vite-template`
    *   *Pros:* Pre-wired Shadcn UI.
    *   *Cons:* Lags behind latest versions, potential bloat.
    *   *Verdict:* Rejected to avoid maintenance drift.

### Selected Starter: Official `create-tauri-app`

**Rationale for Selection:**
Selected for maximum control and "Gold Standard" implementation. Allows clean integration of Tailwind v4 and React 19 without fighting legacy template configurations. Critical for implementing the "Smart Shell" pattern where strict separation of concerns is required.

**Initialization Command:**

```bash
npm create tauri-app@latest problem-hunter -- --template react-ts
# Followed by manual setup:
# npm install -D tailwindcss@4 @tailwindcss/vite
# npx shadcn@latest init
```

**Architectural Decisions Provided by Starter:**

**Language & Runtime:**
- TypeScript 5.x (Strict Mode enabled by default)
- React 19 (via Vite template)

**Styling Solution:**
- Tailwind CSS v4 (Manual additions)
- Shadcn UI (Manual initialization for full component ownership)

**Build Tooling:**
- Vite (Fast HMR, optimized production builds)

**Testing Framework:**
- Vitest + React Testing Library (To be added manually)

**Code Organization:**
- `src-tauri` (Rust Backend)
- `src` (React Frontend)
- Clean slate for "Smart Shell" directory structure

**Development Experience:**
- Hot Module Replacement (HMR) for both Rust and Webview
- Dual-console debugging (Terminal for Rust, DevTools for React)

**Note:** Project initialization using this command should be the first implementation story.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**
- **Persistence Engine:** `tauri-plugin-store` (File-based JSON)
- **API Key Management:** Hybrid Strategy (Keychain Primary, File Fallback)
- **AI Service Integration:** Rust Backend (`reqwest`)

**Important Decisions (Shape Architecture):**
- **Starter Template:** `create-tauri-app` + Manual Shadcn/Tailwind
- **Update Strategy:** Tauri Native Updater (GitHub Releases)

**Deferred Decisions (Post-MVP):**
- **Database Migration:** SQLite migration deferred until complex relational data is needed.
- **Multi-User Support:** Deferred indefinitely (single-user desktop focus).

### Data Architecture

**Persistence Strategy: Hybrid Setup**
- **Session State (Drafts):** `tauri-plugin-store` (`current_draft.json`).
    - *Rationale:* Fast, reactive auto-save for the work-in-progress.
- **Long-Term Storage (History):** Individual JSON files in `AppData/workflows/*.json`.
    - *Rationale:* Scalable. Prevents loading massive history blobs into memory on startup (The "JSON Database" Smell).

### Authentication & Security

**API Key Management: Hybrid Strategy**
- **Decision:** System Keychain Primary (via `tauri-plugin-keychain`) with Explicit Fallback.
- **Behavior:**
    1.  Attempt to save Key to OS Keychain (Best UX/Security).
    2.  If failed or unavailable: Fallback to local storage/file but display persistent **"⚠️ INSECURE MODE"** warning to user.
- **Rationale:** Balances "Sales-Ready" polish with "Works Everywhere" reliability. Prevents "it doesn't work on my machine" issues related to broken keyrings.

### API & Communication Patterns

**AI Service Layer: Rust Backend Integration**
- **Decision:** All AI logic (Groq/OpenAI/Anthropic) executed in Rust using `reqwest`.
- **Rationale:** Defines the **"Smart Shell"** pattern. Keeps API keys out of WebView memory. Handles heavy JSON validation and complexity metrics off the main thread to ensure UI responsiveness.
- **Pattern:** Frontend invokes Tauri Commands -> Rust Logic -> AI Provider.

### Frontend Architecture

**State Management: Strict UI/Domain Separation**
- **UI State (Zustand):** Purely local view state (Sidebar open, Dark mode, Form inputs). NEVER crosses the bridge.
- **Domain State (Rust):** Business entities (Workflows, API Keys).
- **The Bridge:** Frontend only calls Rust for **Commitments** (Save, Generate, Load). It does NOT ask Rust "is the sidebar open?".
- **Rationale:** Reduces boilerplate. Leverages React for interactivity and Rust for transactional safety.

### Infrastructure & Deployment

**Update Strategy: Tauri Updater**
- **Decision:** Native Tauri Updater using GitHub Releases.
- **Rationale:** Zero-cost infrastructure, integrated with GitHub Actions CI/CD.

### Decision Impact Analysis

**Implementation Sequence:**
1.  **Skeleton:** Initialize `create-tauri-app` (React/TS) and configure Tailwind v4 + Shadcn UI.
2.  **Core:** Implement Rust `ServiceLayer` and `Store` configuration.
3.  **Security:** Implement `KeyManager` with Hybrid Keychain/Fallback logic.
4.  **UI:** Connect Frontend Views (Settings, Problem Input) to Rust Commands.

**Cross-Component Dependencies:**
- `ServiceLayer` depends on `KeyManager` to retrieve API keys.
- `Store` persistence is required before complex workflows can be safely generated to prevent data loss.

## Implementation Patterns & Consistency Rules

### Pattern Categories Defined

**Critical Conflict Points Identified:**
5 areas where AI agents could make different choices: Naming, Structure, Formatting, Communication, Process.

### Naming Patterns

**Database & Store Naming Conventions:**
- JSON/Store Keys: `camelCase` (e.g., `apiKey`, `solvedProblems`)
- Rust Struct Fields: `snake_case` (serialized to `camelCase` via `#[serde(rename_all = "camelCase")]`)

**API & Command Naming Conventions:**
- Tauri Commands: `snake_case` (e.g., `get_api_key`, `save_workflow`) in Rust.
- Frontend Invocation: `invoke('get_api_key', { ... })`

**Code Naming Conventions:**
- React Components: `PascalCase` (e.g., `ProblemCard.tsx`)
- Functions/Variables (TS): `camelCase` (e.g., `handleGenerate`, `isLoading`)
- Files: `kebab-case` (e.g., `problem-card.tsx`, `api-client.ts`) - **Strict Compliance Required**

### Structure Patterns

**Project Organization:**
- Group by **Type** (Flat Structure for MVP):
    - `src/components/*`: Reusable UI components (Buttons, Cards).
    - `src/views/*`: Top-level page views (Settings, Dashboard).
    - `src/lib/*`: Helpers, Stores, API logic.
    - `src/hooks/*`: Custom React hooks.

**File Structure Patterns:**
- Components: Co-located styles/tests not needed for MVP; single file per component preferred.
- Configuration: `src/config.ts` for app-wide constants.

### Format Patterns

**API Response Formats:**
- Rust Commands return `Result<T, String>` (where String is a human-readable error message).
- Frontend assumes strict typing via `zod` schemas for complex objects (n8n JSON).

**Data Exchange Formats:**
- Examples:
  - Boolean: `true`/`false`
  - Dates: ISO 8601 Strings (`YYYY-MM-DDTHH:mm:ss.sssZ`)

### Communication Patterns

**Event System Patterns:**
- Tauri Events: `kebab-case` (e.g., `workflow-generated`, `error-occurred`).
- Payload: JSON Objects `{ type: string, payload: any }`.

**State Management Patterns:**
- Stores: `Zustand`.
- Actions: Verb-noun naming (e.g., `setApiKey`, `addProblem`).
- Structure: Separate stores for separate concerns (`useSettingsStore`, `useSessionStore`).

### Process Patterns

**Error Handling Patterns:**
- **Rust:** No panics. Propagate errors to `Result` and return to frontend.
- **Frontend:** Catch promise rejections. Display user-friendly Toast for errors. Log technical details to console.

**Loading State Patterns:**
- Boolean flags in stores: `isGenerating`, `isAnalyzing`.
- UI: Disable buttons and show spinners/skeletons. No blocking generic overlays unless critical.

### Enforcement Guidelines

**All AI Agents MUST:**
1.  Use `kebab-case` for ALL filenames.
2.  Use `Result<T, E>` for ALL Rust commands.
3.  Use `Zustand` for ALL global state.

## Project Structure & Boundaries

### Complete Project Directory Structure
```text
problem-hunter/
├── src-tauri/                 # RUST BACKEND (The "Brain")
│   ├── src/
│   │   ├── main.rs           # Entry point & Setup
│   │   ├── lib.rs            # Command registry & Plugin setup
│   │   ├── commands/         # EXPOSED API (Frontend-Callable)
│   │   │   ├── mod.rs
│   │   │   ├── session.rs    # Session management (save/load)
│   │   │   └── ai.rs         # AI Generation commands
│   │   ├── services/         # INTERNAL LOGIC (Pure Rust)
│   │   │   ├── mod.rs
│   │   │   ├── llm_client.rs # Unified AI client (Groq/OpenAI)
│   │   │   └── n8n.rs        # Workflow generation & validation
│   │   ├── store/            # PERSISTENCE
│   │   │   └── mod.rs        # tauri-plugin-store wrapper
│   │   └── security/
│   │       └── key_manager.rs # Hybrid Keychain/File logic
│   ├── tauri.conf.json       # App Configuration & Permissions
│   └── capabilities/         # Security Capabilities (allowlists)
│
├── src/                      # REACT FRONTEND (The "Face")
│   ├── main.tsx              # Entry point
│   ├── App.tsx               # Routing & Layout
│   ├── index.css             # Tailwind v4 Global Styles
│   ├── components/           # GENERIC UI (Shadcn/Primitive)
│   │   ├── ui/               # Button, Input, Card, etc.
│   │   └── icons/            # Lucide wrapper icons
│   ├── features/             # FEATURE MODULES (Domain Logic)
│   │   ├── discovery/        # Problem Finding Feature
│   │   │   ├── components/   # Feature-specific UI
│   │   │   └── hooks/        # Feature-specific logic
│   │   ├── workflow/         # Workflow Generation Feature
│   │   │   ├── components/   # e.g., WorkflowGraph
│   │   │   └── hooks/        # e.g., useWorkflowGenerator
│   │   └── posts/            # Post Generation Feature
│   │       ├── components/   # e.g., PostPreview
│   │       └── hooks/        # e.g., usePostRefiner
│   ├── views/                # PAGE VIEWS (Layout Compositions)
│   │   ├── DiscoveryView.tsx
│   │   ├── WorkflowView.tsx
│   │   └── PostsView.tsx
│   ├── lib/                  # SHARED UTILITIES
│   │   ├── store.ts          # Global Zustand Store
│   │   ├── commands.ts       # Typed Tauri Command wrappers
│   │   └── types.ts          # Shared TypeScript interfaces
│   └── hooks/                # SHARED HOOKS
│       └── use-toast.ts
```

### Architectural Boundaries

**API Boundaries (The Air Gap):**
- **Frontend:** NEVER calls `services/*` directly.
- **Bridge:** `src/lib/commands.ts` <-> `src-tauri/src/commands/*`.
- **Constraint:** All data crossing the bridge must be Serializable (JSON).

**Component Boundaries:**
- **Generic vs Feature:** `components/ui` knows nothing about business logic. `features/*` contains all business logic.
- **View Responsibility:** Views (`src/views`) are layout containers. They compose Feature Components and connect them to the Global Store.

**Data Boundaries:**
- **Secret Safety:** API Keys exist ONLY in `src-tauri/store` (Rust memory/disk). They are NEVER sent to the Frontend fully (only masked versions or existence checks).
- **Session State:** Persistent draft state lives in `tauri-plugin-store` (Disk). Frontend `zustand` store syncs with this on mount and on change.

### Requirements to Structure Mapping

**Feature Mapping:**
- **Multi-Provider AI:**
    - Logic: `src-tauri/src/services/llm_client.rs`
    - Settings UI: `src/features/settings/components/ProviderConfig.tsx`
- **n8n Workflow Generation:**
    - Logic: `src-tauri/src/services/n8n.rs`
    - Visualization: `src/features/workflow/components/WorkflowPreview.tsx`
- **Security (API Keys):**
    - Logic: `src-tauri/src/security/key_manager.rs`

**Cross-Cutting Concerns:**
- **Toast Notifications:** `src/hooks/use-toast.ts` (Frontend) + Error propagation from Rust Commands.
- **Styling:** Tailwind v4 configured in `src/index.css` and `app.css`.

### Integration Points

**Internal Communication:**
- **Sync:** Zustand Middleware listens for state changes -> Invokes `save_draft` command.
- **Events:** Rust emits `generation-progress` event -> Frontend `useListen` hook updates UI bar.

**Development Workflow:**
- **Repo:** Monorepo-like structure (Rust and JS co-located).
- **Run:** `npm tauri dev` runs both Vite (HMR) and Cargo (Watch).
