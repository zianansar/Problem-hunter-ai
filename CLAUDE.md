# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**ProblemHunter AI** is a desktop application built with Tauri v2 that helps automation agencies discover business problems, architect automation solutions, and generate deployment-ready n8n workflows. The app uses Groq's Llama 3.1 70B model for AI-powered workflow generation.

The application operates in a simulated mode where it discovers business problems (manually tracked tasks), generates multiple solution options with varying complexity levels, creates n8n workflow JSON, and produces marketing content to pitch solutions.

## Development Commands

### Running the Application
```bash
npm run tauri dev          # Start Tauri in development mode (first run takes time to compile Rust)
```

### Building
```bash
npm run build              # Build frontend (TypeScript + Vite)
npm run tauri build        # Build production desktop app
```

### Frontend Only
```bash
npm run dev                # Run Vite dev server on port 1420
npm run preview            # Preview production build
```

### Sidecar (Optional - Not Currently Used)
The `sidecar/` directory contains a Node.js service that was intended for advanced AI processing but is currently unused. The app uses a mock implementation in `src/lib/sidecar.ts` instead.

```bash
cd sidecar
npm run build              # Compile TypeScript sidecar
npm start                  # Run compiled sidecar
```

## Architecture

### Tech Stack
- **Desktop Framework**: Tauri v2 (Rust backend, minimal footprint)
- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (with Vite plugin)
- **State Management**: Zustand (single store pattern)
- **AI**: Groq API (Llama 3.1 70B Versatile) for workflow generation
- **Build Tool**: Vite 7

### Application Structure

```
src/
├── main.tsx              # App entry point
├── App.tsx               # Main router (view switcher based on Zustand state)
├── views/                # Full-screen view components
│   ├── SearchView.tsx    # Problem discovery interface
│   ├── ResultsView.tsx   # List of discovered problems
│   ├── SolutionsView.tsx # Solution options for selected problem
│   ├── WorkflowView.tsx  # n8n JSON generation & preview
│   └── PostView.tsx      # LinkedIn post generation
└── lib/
    ├── store.ts          # Zustand global state (single source of truth)
    └── sidecar.ts        # Mock AI bridge (simulates problem discovery & generation)

src-tauri/
├── src/
│   ├── main.rs           # Tauri entry point
│   └── lib.rs            # Tauri app builder with plugins
├── Cargo.toml            # Rust dependencies
└── tauri.conf.json       # Tauri configuration
```

### State Management Architecture

The entire application state lives in a single Zustand store (`src/lib/store.ts`). This includes:

- **User settings**: API key (stored in localStorage)
- **Search configuration**: Selected data sources, target industry, skills
- **Problems**: Discovered opportunities with automation scoring
- **Solutions**: Multiple solution options per problem (Simple/Medium/Advanced)
- **Generated content**: n8n workflow JSON, LinkedIn posts
- **UI state**: Current view, loading states, errors
- **Queue**: Problems saved for later review
- **Solved problems**: Persisted to localStorage to filter out revisited problems

**Key Pattern**: All views read from and write to this single store. No prop drilling.

### View Flow

The app follows a linear wizard-like flow controlled by `currentView` in the store:

1. **SearchView** → User configures search (sources, skills, industry)
2. **ResultsView** → Displays simulated problems with automation scores
3. **SolutionsView** → Shows 3 solution tiers (Simple/Medium/Advanced) for selected problem
4. **WorkflowView** → Generates n8n workflow JSON from selected solution
5. **PostView** → Generates LinkedIn marketing post

Navigation is handled by calling `setCurrentView()` from the store.

### AI Integration Pattern

**Current Implementation** (Mock Mode):
- `src/lib/sidecar.ts` contains a `MockSidecarBridge` class
- Simulates problem discovery with pre-defined templates
- Generates solution options with node architectures (10-30 nodes each)
- Calls Groq API directly from the browser for workflow/post generation
- Falls back to template-based generation if API fails

**Workflow Generation**:
1. User selects a solution option
2. System builds a detailed prompt with problem context + solution architecture
3. Calls Groq API with Llama 3.1 70B to generate valid n8n JSON
4. Validates and cleans the response
5. Falls back to procedural generation if AI fails

### Tauri Integration

**Minimal Rust Surface Area**: The Rust backend is intentionally thin. Most logic lives in TypeScript.

**Tauri Plugins Used**:
- `tauri-plugin-opener` - Open external URLs
- `tauri-plugin-shell` - Execute shell commands (unused currently)
- `tauri-plugin-clipboard-manager` - Copy workflow JSON to clipboard

**Key Configuration** (`src-tauri/tauri.conf.json`):
- Dev server: `http://localhost:1420`
- Frontend dist: `../dist`
- CSP disabled for AI API calls

### Data Persistence

**LocalStorage Keys**:
- `problemhunter_solved_ids` - Array of solved problem IDs to prevent re-showing
- API key stored via Zustand persist (automatically handled)

**No Database**: All state is ephemeral except for the above localStorage items.

### Mock vs Real Data

The app currently operates in **mock mode**:
- `sidecar.ts` contains hardcoded problem templates and solution architectures
- Real problem discovery from Reddit/LinkedIn/Twitter is not implemented
- The mock generates convincing simulated data for demonstration

**To add real discovery**: Replace `MockSidecarBridge.search()` with actual API calls to social platforms or implement the Node.js sidecar with Puppeteer.

## Development Guidelines

### Adding New Solution Options

Solution options are defined in `src/lib/sidecar.ts` in the `getSolutionOptions()` method. Each solution must include:

```typescript
{
  id: string,
  name: string,
  description: string,
  complexity: 'Simple' | 'Medium' | 'Advanced',
  estimatedTime: string,
  nodeCount: number,
  nodes: {
    trigger: string,
    dataSource: string[],
    processing: string[],
    ai: string[],
    output: string[]
  },
  benefits: string[],
  limitations: string[]
}
```

### Modifying Workflow Generation

The workflow generation has two paths:

1. **AI Path** (`generateWorkflow` in sidecar.ts):
   - Calls Groq API with structured prompt
   - Parses JSON response
   - Validates node structure

2. **Fallback Path**:
   - Procedurally generates n8n nodes from solution architecture
   - Maps node names to n8n node types
   - Creates linear connection chain

To modify node type mappings, edit the `addNode()` function in `generateWorkflow()`.

### Adding New Views

1. Create view component in `src/views/`
2. Add view name to `currentView` type in `src/lib/store.ts`
3. Add case to switch statement in `src/App.tsx`
4. Navigate using `setCurrentView('your-view')` from the store

### Working with Tauri Commands

To add new Rust commands:

1. Define command in `src-tauri/src/lib.rs`:
```rust
#[tauri::command]
fn my_command(param: &str) -> String {
    // implementation
}
```

2. Register in `invoke_handler`:
```rust
.invoke_handler(tauri::generate_handler![greet, my_command])
```

3. Call from TypeScript:
```typescript
import { invoke } from '@tauri-apps/api/core';
const result = await invoke('my_command', { param: 'value' });
```

## Common Patterns

### Using the Store
```typescript
import { useStore } from '../lib/store';

function MyComponent() {
  const { apiKey, setApiKey, problems, setCurrentView } = useStore();

  // Read state: apiKey, problems
  // Write state: setApiKey('key'), setCurrentView('results')
}
```

### Calling AI Services
```typescript
import { sidecar } from '../lib/sidecar';

// Search for problems
const { problems } = await sidecar.search(sources, skills, ignoredIds, industry);

// Get solution options
const { solutions } = await sidecar.getSolutionOptions(problemId);

// Generate workflow
const { workflow } = await sidecar.generateWorkflow(problem, solution);

// Generate post
const { post } = await sidecar.generatePost(problem, solution);
```

### Infinite Problem Generation

The app includes an "infinite fallback generator" that creates new problems when filtered results are empty. This ensures users always see fresh content even after marking problems as solved. See `MockSidecarBridge.search()` for implementation.

## Important Notes

- **API Key Required**: Users must provide a Groq API key on first launch for workflow/post generation
- **Windows Specific**: The `src-tauri/Cargo.toml` includes Windows-specific configurations
- **First Build Slow**: Initial `npm run tauri dev` compiles Rust dependencies (can take 3-5 minutes)
- **Vite Port**: Development server runs on port 1420 (configured in `vite.config.ts`)
- **No Tests**: The project currently has no test suite
- **Mock Data**: All problem discovery is simulated - no real social media scraping occurs
