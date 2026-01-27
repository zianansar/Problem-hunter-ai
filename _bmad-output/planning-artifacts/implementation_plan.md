# Implementation Plan - ProblemHunter AI: Platform Chameleon Update

The goal is to transform ProblemHunter AI into an end-to-end growth engine by adding a "Content Lab" and overhauling the UI. This is a **Brownfield** update, meaning we are integrating into an existing React/Tauri codebase.

## User Review Required

> [!IMPORTANT]
> **Constraint Check (Image Gen):** We are proceeding with **Text-Only** content generation for this MVP (as decided in brainstorming). Images are out of scope.
> **Constraint Check (Groq API):** We assume the user has a valid Groq API key with access to Llama3-70b/Mixtral.

## Proposed Changes

### Core Logic & State Management

#### [MODIFY] [store.ts](file:///e:/AntiGravity%20Projects/ProblemHunter%20AI/src/lib/store.ts)
- Add `generatedContent` interface (linkedIn, instagram, twitter variants).
- Update `Problem` interface or create a mapping to store content per problem.
- Add `toggleContentPanel` action (or `setWorkspaceMode` split vs single).

### New Features: Content Lab & Workspace

#### [NEW] [WorkspaceView.tsx](file:///e:/AntiGravity%20Projects/ProblemHunter%20AI/src/views/WorkspaceView.tsx)
- Implements the **Split View** layout.
- **Left Panel:** Reuses `SolutionsView` components (or refactored version).
- **Right Panel:** New `ContentLab` component.

#### [NEW] [ContentLab.tsx](file:///e:/AntiGravity%20Projects/ProblemHunter%20AI/src/components/ContentLab.tsx)
- UI for tabbed content generation (LinkedIn, IG, X).
- "Generate" buttons triggering Groq API.
- Copy-to-clipboard actions.

### Architecture & API

#### [NEW] [content-engine.ts](file:///e:/AntiGravity%20Projects/ProblemHunter%20AI/src/lib/content-engine.ts)
- Specialized prompt engineering for "The Thought Leader", "The Visual Hook", and "The Thread".
- Function `generatePlatformContent(problem, solution, platform)` calling Sidecar/Groq.

#### [MODIFY] [App.tsx](file:///e:/AntiGravity%20Projects/ProblemHunter%20AI/src/App.tsx)
- Add new route/case for `workspace`.

### UI/UX Overhaul ("Midnight Professional")

#### [MODIFY] [index.css](file:///e:/AntiGravity%20Projects/ProblemHunter%20AI/src/index.css) (or App.css)
- **Typography:** Switch font stack to Inter/System-UI with tighter tracking for headings.
- **Colors:** Deepen the background (`bg-slate-950`), refine accent gradients to be more subtle (less "neon", more "glow").
- **Spacing:** Increase global padding/margins.

#### [MODIFY] [ResultCard.tsx](file:///e:/AntiGravity%20Projects/ProblemHunter%20AI/src/components/ResultCard.tsx) (Refactor probable)
- Remove generic card borders. Use background separation and subtle hover lifts.

## Verification Plan

### Automated Tests
- None planned for this MVP (UI heavy).

### Manual Verification
1.  **Search Flow:** Verify Search -> Results works as before.
2.  **Workspace Flow:** Select a problem -> Verify Split View opens.
3.  **Content Gen:** Click "Generate LinkedIn" -> Verify Groq returns structured text.
4.  **Persistence:** Reload app -> Verify generated content is still there (local storage).
5.  **Aesthetics:** Verify the "AI look" is gone (fonts, spacing check).
