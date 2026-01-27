# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**ProblemHunter AI** is a desktop application built with Tauri v2 that helps automation agencies discover business problems, architect automation solutions, and generate deployment-ready n8n workflows. The app uses Groq's Llama 3.1 70B model for AI-powered workflow generation.

The application operates in a simulated mode where it discovers business problems (manually tracked tasks), generates multiple solution options with varying complexity levels, creates n8n workflow JSON, and produces marketing content to pitch solutions.

## Development Commands

```bash
npm run tauri dev          # Start Tauri in development mode (first run compiles Rust ~3-5 min)
npm run tauri build        # Build production desktop app
npm run dev                # Run Vite dev server only (port 1420)
npm run build              # Build frontend (TypeScript + Vite)
```

## Architecture

### Tech Stack
- **Desktop Framework**: Tauri v2 (Rust backend, minimal footprint)
- **Frontend**: React 19 + TypeScript + Vite 7
- **Styling**: Tailwind CSS v4 (with Vite plugin)
- **State Management**: Zustand (single store pattern)
- **AI**: Groq API (Llama 3.1 70B Versatile)

### Key Files

| File | Purpose |
|------|---------|
| `src/lib/store.ts` | Zustand global state - single source of truth for entire app |
| `src/lib/sidecar.ts` | Mock AI bridge - problem discovery, solution generation, Groq API calls |
| `src/App.tsx` | View router - switches based on `currentView` from store |
| `src/views/*.tsx` | Full-screen view components (SearchView → ResultsView → SolutionsView → WorkflowView → PostView) |

### State Management

All state lives in a single Zustand store (`src/lib/store.ts`). Views read/write directly via `useStore()` hook. No prop drilling.

```typescript
const { apiKey, problems, currentView, setCurrentView } = useStore();
```

### View Flow

Linear wizard controlled by `currentView`:
1. **SearchView** → Configure sources, skills, industry
2. **ResultsView** → Display discovered problems with automation scores
3. **SolutionsView** → Show 3 solution tiers (Simple/Medium/Advanced)
4. **WorkflowView** → Generate n8n workflow JSON
5. **PostView** → Generate LinkedIn marketing post

### AI Integration

`MockSidecarBridge` in `src/lib/sidecar.ts`:
- `search()` - Returns simulated problems (infinite fallback generator ensures fresh content)
- `getSolutionOptions()` - Returns 3 solution tiers with node architectures (10-30 nodes)
- `generateWorkflow()` - Calls Groq API for n8n JSON, falls back to procedural generation
- `generatePost()` - Creates LinkedIn post from problem/solution context

### Data Persistence

**LocalStorage only**:
- `problemhunter_solved_ids` - Array of solved problem IDs
- API key stored via Zustand persist

### Tauri Integration

Minimal Rust surface. Most logic in TypeScript.

**Plugins**: `tauri-plugin-opener`, `tauri-plugin-shell`, `tauri-plugin-clipboard-manager`

**Config** (`src-tauri/tauri.conf.json`): CSP disabled for AI API calls, dev server at `localhost:1420`

## Development Guidelines

### Adding New Views
1. Create component in `src/views/`
2. Add to `currentView` type in `src/lib/store.ts`
3. Add case to switch in `src/App.tsx`

### Adding Solution Options
Define in `getSolutionOptions()` in `src/lib/sidecar.ts`:
```typescript
{
  id: string,
  name: string,
  description: string,
  complexity: 'Simple' | 'Medium' | 'Advanced',
  estimatedTime: string,
  nodeCount: number,
  nodes: { trigger, dataSource[], processing[], ai[], output[] },
  benefits: string[],
  limitations: string[]
}
```

### Modifying Workflow Generation
Two paths in `generateWorkflow()`:
1. **AI Path**: Groq API call → JSON parse → validation
2. **Fallback Path**: Procedural node generation from solution architecture

Node type mappings are in the `addNode()` function.

### Adding Tauri Commands
```rust
// src-tauri/src/lib.rs
#[tauri::command]
fn my_command(param: &str) -> String { ... }
// Register in invoke_handler
```
```typescript
import { invoke } from '@tauri-apps/api/core';
await invoke('my_command', { param: 'value' });
```

## Notes

- **API Key Required**: Groq API key needed for workflow/post generation
- **Mock Data**: Problem discovery is simulated - no real social media scraping
- **No Tests**: Project has no test suite
- **Sidecar Directory**: Contains unused Node.js service (intended for advanced AI processing)
