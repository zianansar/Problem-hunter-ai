# Implementation Plan - ProblemHunter AI: Simplified Content Generation Update

The goal is to add practical content generation (LinkedIn + Facebook posts) to ProblemHunter AI without disrupting the existing UI flow. This is a **Brownfield** update, meaning we are integrating into an existing React/Tauri codebase.

> **Reconciliation Note:** This implementation plan has been simplified from the original brainstorming vision. The complex split-view "Content Lab" architecture has been replaced with a minimal, sequential approach that extends the existing view flow.

## User Review Required

> [!IMPORTANT]
> **Scope Simplification:** We are building **2 platforms only** (LinkedIn + Facebook). Instagram and X/Twitter are out of scope.
> **UI Simplification:** No split-view architecture. Content generation extends existing sequential flow.
> **Constraint Check (Image Gen):** Text-only content generation for MVP. Images are out of scope.
> **Constraint Check (Groq API):** Valid Groq API key with access to Llama 3.1 70B required.

## Proposed Changes

### Core Logic & State Management

#### [MODIFY] [store.ts](file:///e:/AntiGravity%20Projects/ProblemHunter%20AI/src/lib/store.ts)
- Add `generatedContent` interface (linkedIn, facebook only)
- Store content linked to `selectedProblem` or `selectedSolution`
- No complex workspace mode toggles needed

### New Features: Content Generation (Minimal)

#### [MODIFY] [sidecar.ts](file:///e:/AntiGravity%20Projects/ProblemHunter%20AI/src/lib/sidecar.ts)
- Add `generateLinkedInPost(problem, solution)` function
- Add `generateFacebookPost(problem, solution)` function
- Both call Groq API with platform-specific prompts
- Similar pattern to existing `generatePost()` method

**OR (Alternative Architecture):**

#### [NEW] [content-engine.ts](file:///e:/AntiGravity%20Projects/ProblemHunter%20AI/src/lib/content-engine.ts)
- Specialized prompt engineering for LinkedIn and Facebook tones
- Function `generatePlatformContent(problem, solution, platform)` calling Groq
- Keeps content generation logic separate from sidecar if preferred

#### [MODIFY] Existing Views (No new WorkspaceView needed)
- **Option A:** Add content generation UI to `PostView.tsx` (extend existing view)
- **Option B:** Add a simple `ContentView.tsx` after WorkflowView in the existing flow
- No split-view complexity - just extend the sequential navigation

### UI/UX Polish (Subtle Improvements)

#### [MODIFY] [index.css](file:///e:/AntiGravity%20Projects/ProblemHunter%20AI/src/index.css) or component styles
- **Typography:** Improve font readability (consider Inter or system fonts)
- **Spacing:** Increase breathing room where cramped
- **Colors:** Subtle refinements to existing theme (no dramatic overhaul)
- Keep existing component structure - just polish

#### [OPTIONAL] Component refinements
- Minor tweaks to cards/panels for cleaner look
- No major restructuring needed

## Verification Plan

### Automated Tests
- None planned for this MVP (UI heavy, personal tool).

### Manual Verification
1.  **Existing Flow:** Verify Search → Results → Solutions → Workflow flow still works
2.  **Content Generation:**
    - Select a problem + solution
    - Generate LinkedIn post → Verify Groq returns professional-toned content
    - Generate Facebook post → Verify Groq returns conversational-toned content
3.  **Copy to Clipboard:** Verify copy functionality works for both platforms
4.  **Persistence:** Reload app → Verify generated content persists (localStorage)
5.  **UI Polish:** Verify visual improvements are noticeable but not disruptive

## Removed from Scope

The following items from the original brainstorming/PRD are **NOT being implemented** in this simplified version:

- ❌ Split-view "Workspace" layout (WorkspaceView.tsx)
- ❌ Content Lab component (ContentLab.tsx)
- ❌ Instagram post generation
- ❌ X/Twitter thread generation
- ❌ Real-time content updates
- ❌ Dramatic "Midnight Professional" UI overhaul
- ❌ Complex parallel flow architecture
