---
stepsCompleted: [1, 2, 3, 4]
inputDocuments: ['E:/AntiGravity Projects/ProblemHunter AI/_bmad-output/planning-artifacts/prd.md', 'E:/AntiGravity Projects/ProblemHunter AI/_bmad-output/planning-artifacts/ux-design-specification.md', 'E:/AntiGravity Projects/ProblemHunter AI/_bmad-output/planning-artifacts/architecture.md']
---

# ProblemHunter AI - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for ProblemHunter AI, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

FR-WF-001: n8n Workflow Generation (Create valid, complex n8n JSON from problem context)
FR-WF-002: Workflow Trust Signals Display (Show node/connection counts before copy)
FR-POST-001: Sequential Post Generation (Generate LinkedIn + Facebook posts after workflow verification)
FR-POST-002: Platform-Specific Content Tone (Professional for LI, Conversational for FB)
FR-POST-003: Post Regenerate Capability (Individual regeneration for each platform)
FR-API-001: Multi-API Provider Support (Manual switching between Groq, OpenAI, Anthropic)
FR-API-002: Cost Transparency Display (Show estimated cost near generate buttons)
FR-COPY-001: Copy-to-Clipboard with Visual Confirmation (Color-coded buttons, instant feedback)
FR-DATA-001: Content Persistence (Local storage of drafts across sessions)
FR-UI-001: UI Visual Polish (Dark theme, professional typography)

### NonFunctional Requirements

NFR-QUAL-001: Workflow Generation Quality (95% valid import rate)
NFR-PERF-001: Post Generation Speed (<30s for both posts)
NFR-PERF-002: Copy Action Responsiveness (<100ms feedback)
NFR-REL-001: API Failure Graceful Degradation (Manual recovery, no auto-failover)
NFR-USE-001: Multi-Monitor Workflow Support (Confirmations visible across windows)
NFR-USE-002: Professional Visual Quality (WCAG AA Contrast, Dark Theme)
NFR-COMP-001: Platform Compatibility (Windows, macOS, Linux)
NFR-ACC-001: Accessibility Baseline (Keyboard navigation)

### Additional Requirements

**From Architecture:**
- **Stack:** Tauri 2.0, React 19, TypeScript 5.8, Tailwind v4
- **Starter:** Official `create-tauri-app` (React-TS template) + Manual Shadcn setup
- **Persistence:** `tauri-plugin-store` (File-based JSON) for Drafts
- **Security:** "Smart Shell" Pattern (Rust Backend for AI logic, API Keys in Rust/Keychain)
- **State Mgmt:** Strict UI (Zustand) vs Domain (Rust) separation
- **Structure:** Feature-first directory structure (`src/features/*`)

**From UX Design:**
- **Core Loop:** Sequential Flow (Browse -> Workflow -> Verify -> Posts)
- **Trust Principle:** Verification (Metrics) BEFORE Commitment (Copy)
- **Efficiency:** Single-click "Generate Both Posts" action
- **Safety:** Color-coded copy actions (Blue=Workflow, LI-Blue, FB-Blue)
- **Theme:** Professional Dark Mode (Claude Code inspired)
- **API Visibility:** Always-visible API selector in header

### FR Coverage Map

{{requirements_coverage_map}}

### FR Coverage Map

FR-UI-001, FR-API-001, FR-DATA-001: Epic 1 (Foundation)
FR-DISC-001 (New): Epic 2 (Discovery)
FR-WF-001, FR-WF-002, FR-API-002: Epic 3 (Workflow Engine)
FR-POST-001, FR-POST-002, FR-POST-003: Epic 4 (Content Factory)
FR-COPY-001, NFR-PERF-001, NFR-USE-001: Epic 5 (Delivery Pipeline)

## Epic List

### Epic 1: The Secure Shell (Foundation)
**Goal:** Establish the verified "Smart Shell" architecture with secure API Key management and strict Frontend/Backend separation.
**Value:** User can launch the app, securely store credentials, and navigate the polished dark-view interface.
**FRs covered:** FR-API-001, FR-UI-001, FR-DATA-001, NFR-ACC-001, NFR-COMP-001

### Epic 2: The Problem Hunter (Discovery)

**Goal:** Implement the "Problem Discovery" module to scrape and analyze social platforms for solvable business problems.
**Value:** User can find relevant problems automatically instead of manual input.

### Story 2.1: Rust Scraper Integration (Backend)

As a Developer,
I want to implement the actual web scraping logic in Rust,
So that the application connects to real data sources instead of using mock data.

**Acceptance Criteria:**

**Given** The Rust backend service `scraper.rs`
**When** It receives a search query and source list (Reddit/LinkedIn/Twitter)
**Then** It should execute real HTTP requests (or call a scraping provider API) to fetch content
**And** It should handle rate limiting and network errors gracefully
**And** It should return "Raw Text" content ready for analysis
**And** The API key for the scraping provider (if used) is securely managed

### Story 2.2: AI Analysis Service (Backend)

As a Developer,
I want to move the "Raw Text to Problem JSON" AI logic from `sidecar.ts` to Rust,
So that my API keys remain secure and the heavy processing is handled natively.

**Acceptance Criteria:**

**Given** The Rust backend service `llm_client.rs`
**When** It receives raw text from the Scraper Service
**Then** It sends a structured prompt to the selected AI Provider (Groq/OpenAI) via `reqwest`
**And** It parses the AI response into a validated `Problem` JSON object (Title, Pain Points, Evidence)
**And** It handles JSON parsing errors by retrying or returning a structured error
**And** It logs the token usage for cost estimation

### Story 2.3: Discovery UI Polish & Wiring (Frontend)

As a User,
I want a polished "Search" interface that connects to the real backend and handles loading states by displaying a Skeleton Loader with active text status updates,
So that I trust the tool is working even when scraping takes time.

**Acceptance Criteria:**

**Given** The `SearchView.tsx` component
**When** I click "Hunt for Problems"
**Then** It calls the Rust Command `search_problems` (Story 2.1 + 2.2) instead of `sidecar.ts`
**And** It displays a "Transparent Loading State" (e.g., "Scraping Reddit...", "Analyzing 5 threads...")
**And** The UI typography and spacing are updated to match the "Professional Dark Mode" spec (Inter font, relaxed spacing)
**And** If an error occurs, it shows a clear, non-technical message with a "Retry" button
**And** It implements a strict 30s timeout with a "Partial Results" or "Retry" prompt if exceeded
**And** The "Results List" displays the new real data clearly with source icons

### Epic 3: The Workflow Engine

**Goal:** Implement the AI logic to generate verifiable n8n workflows from discovered problems.
**Value:** User gets a complex, valid automation workflow with proof of quality (trust signals) before copying.

### Story 3.1: Rust Workflow Generator Service (Backend)

As a Developer,
I want to implement the `n8n.rs` service in Rust that generates valid n8n JSON,
So that I can produce complex, verifiable workflows without relying on client-side logic.

**Acceptance Criteria:**

**Given** A selected "Problem" from the Discovery phase
**When** The `generate_workflow` command is invoked
**Then** It constructs a prompt including the problem context and architectural patterns
**And** It requests a JSON completion from the AI Provider
**And** It validates the returned JSON against the n8n schema (nodes array, connections object)
**And** It ensures a minimum of 8 nodes are present (re-prompting if too simple)
**And** It validates that all edges connect to existing Node IDs and the graph is connected
**And** It returns the valid JSON to the frontend

### Story 3.2: Trust Signal Logic (Backend)

As a Developer,
I want to compute complexity metrics for every generated workflow,
So that the user has "Trust Signals" to verify quality before they copy it.

**Acceptance Criteria:**

**Given** A generated n8n workflow JSON
**When** The analysis function runs
**Then** It calculates the total Node Count and Connection Count
**And** It categorizes nodes (AI Ops, Data Ops, Triggers)
**And** It returns a `TrustReport` struct alongside the workflow
**And** It fails generation if the "Trust Score" (node count) is below the credibility threshold (e.g., < 5 nodes)

### Story 3.3: Workflow View & Verification UI (Frontend)

As a User,
I want to see the Workflow structure and its complexity metrics BEFORE I can generate posts or copy it,
So that I verify the quality and don't waste time on bad outputs.

**Acceptance Criteria:**

**Given** The `WorkflowView.tsx` component
**When** The workflow generation completes
**Then** It displays the "Trust Signals" prominently (e.g., "12 Nodes | 5 AI Operations")
**And** It shows a clean visualization or list of the node steps
**And** The "Generate Posts" button becomes active only AFTER this verification
**And** The "Copy Workflow" button is Blue (distinct from social copy buttons)

### Story 3.4: Draft Auto-Save Integration

As a User,
I want my generated workflow to be saved automatically,
So that I can close the app and resume this exact session later.

**Acceptance Criteria:**

**Given** A successful workflow generation
**When** The results are returned to the Frontend
**Then** The state is immediately persisted to `current_draft.json` via the Store
**And** Reloading the app restores the view to this specific workflow and stage

### Epic 4: The Content Factory

**Goal:** Implement sequential generation of platform-specific social media posts.
**Value:** User gets ready-to-post content for LinkedIn (Professional) and Facebook (Conversational) without blank-page paralysis.

### Story 4.1: Post Generation Service (Backend)

As a Developer,
I want to implement the `generate_social_content` command in Rust that invokes the AI to create platform-specific posts,
So that I get distinct content for LinkedIn and Facebook from a single action.

**Acceptance Criteria:**

**Given** A verified Workflow and Problem context
**When** The command is run
**Then** It sends parellel/sequential requests to the AI Provider
**And** It uses specific system prompts for LinkedIn ("Professional, ROI-focus") and Facebook ("Conversational, Helpful")
**And** It returns a `SocialContent` struct containing both post drafts
**And** It returns a structured `Result::Err(ProviderError)` that distinguishes between Auth, RateLimit, and Network errors, allowing retry

### Story 4.2: Post Editing & Display UI (Frontend)

As a User,
I want to see both generated posts side-by-side with clear platform branding,
So that I can review them efficiently without switching tabs.

**Acceptance Criteria:**

**Given** The `PostView.tsx` component
**When** Content is generated
**Then** It displays two distinct cards: Left (LinkedIn) and Right (Facebook)
**And** Each card has the platform logo/colors (Blue #0077B5 vs Blue #1877F2)
**And** The text is editable (textarea) for minor tweaks
**And** The estimated cost of the generation is displayed in the footer

### Story 4.3: Regeneration Logic (Full Stack)

As a User,
I want to regenerate just one post if it doesn't sound like me,
So that I don't lose the other good post or have to start over.

**Acceptance Criteria:**

**Given** The generated posts view
**When** I click "Regenerate" on the LinkedIn card
**Then** It triggers a request to re-generate ONLY the LinkedIn content
**And** The Facebook content remains unchanged
**And** The previous LinkedIn draft is replaced (or effectively overwritten) with the new one
**And** The cost estimate updates to reflect the additional token usage

### Epic 5: The Delivery Pipeline (Export)

**Goal:** Implement the safe export system with visual confirmations and multi-monitor support.
**Value:** User can move content to production (n8n/Socials) instantly and without errors.

### Story 5.1: Smart Clipboard Manager (Frontend)

As a User,
I want my copy actions to be instant and reliable across all OS platforms,
So that I don't experience "did it copy?" anxiety.

**Acceptance Criteria:**

**Given** The final Review/Export screen
**When** I click any copy button
**Then** It uses the `navigator.clipboard` API (or Tauri Clipboard plugin if clearer) to write text
**And** It handles permission errors gracefully (showing a toast if failed)
**And** It performs a "Read-After-Write" verification check to guarantee clipboard content updated
**And** It triggers a Toast Notification (bottom-right) and temporary button state change immediately

### Story 5.2: Multi-Monitor Visual Confirmations (Frontend)

As a User,
I want clear, color-coded visual feedback when I copy something,
So that I can see issues from my peripheral vision while looking at my second monitor.

**Acceptance Criteria:**

**Given** The "Copy Workflow", "Copy LinkedIn", and "Copy Facebook" buttons
**When** I click one (e.g., LinkedIn - Blue)
**Then** The button transforms into a Green "Checkmark" state
**And** The text changes to "Copied!"
**And** This state persists for exactly 2 seconds before reverting
**And** This animation is visible enough to catch peripheral attention

### Story 5.3: End-to-End Session Restoration (Full Stack)

As a User,
I want the app to remember exactly where I was if I close it,
So that I can treat content creation as an asynchronous task (do 5 mins here, 5 mins there).

**Acceptance Criteria:**

**Given** I am in the middle of "Step 2: Post Generation"
**When** I close the app and reopen it later
**Then** It launches directly into "Step 2"
**And** My generated posts are still there
**And** My API provider selection is preserved
**And** I can continue exactly where I left off without clicking "Generate" again

## Epic 1: The Secure Shell (Foundation)

**Goal:** Establish the verified "Smart Shell" architecture with secure API Key management and strict Frontend/Backend separation.
**Value:** User can launch the app, securely store credentials, and navigate the polished dark-view interface.

### Story 1.1: Project Initialization & Structure

As a Developer,
I want to initialize the project with the strict "Smart Shell" directory structure and core dependencies,
So that development can proceed with clean boundaries between Rust and React.

**Acceptance Criteria:**

**Given** A clean development environment
**When** I run the initialization scripts
**Then** A Tauri 2.0 + React 19 + TypeScript 5.x project exists
**And** Tailwind v4 is configured and working
**And** The directory structure matches `src/features`, `src-tauri/services`, `src-tauri/models` exactly
**And** The application runs via `npm tauri dev` showing the default window

### Story 1.2: Persistent Store Configuration

As a User,
I want my work (drafts) to be saved automatically to a persistent local file,
So that I never lose context if I close the app.

**Acceptance Criteria:**

**Given** The Rust backend is running
**When** The `Store` is initialized on startup
**Then** It should load `current_draft.json` from the AppData directory
**And** If the file effectively doesn't exist, it should create one with default empty state
**And** Frontend changes to `SessionStore` should trigger an auto-save to this file (debounced)

### Story 1.3: Secure API Key Manager

As a User,
I want to securely store my AI provider API keys,
So that I can use the app without exposing my credentials in plain text or browser memory.

**Acceptance Criteria:**

**Given** The Settings View
**When** I enter a Groq/OpenAI key and click "Save"
**Then** The key is stored in the System Keychain (via `tauri-plugin-keyring`)
**And** The key is NEVER sent back to the frontend in full (only `sk-****`)
**And** If Keychain fails, it falls back to an encrypted file with a user warning
**And** I can use these keys in Rust-side requests

### Story 1.4: App Navigation & Dark Theme

As a User,
I want a professional dark-themed interface with clear navigation,
So that I can switch between Discovery, Workflow, and Settings views comfortably.

**Acceptance Criteria:**

**Given** The application launch
**When** The window opens
**Then** It displays the "Claude Code" inspired Dark Theme (#1a1a1a background)
**And** A persistent Header/Sidebar allows navigation between "Discovery", "Workflow", and "Settings"
**And** The Global API Selector is visible in the header
**And** The UI is responsive and professional (Shadcn components)
