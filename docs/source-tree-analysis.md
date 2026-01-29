# Source Tree Analysis

## Directory Structure

```
ProblemHunter AI/
├── src/                      # React Frontend Source
│   ├── views/                # Screen-level Components
│   │   ├── SearchView.tsx    # Source selection & search
│   │   ├── ResultsView.tsx   # Problem list display
│   │   ├── SolutionsView.tsx # Solution architecture layout
│   │   ├── WorkflowView.tsx  # n8n JSON generation & visual
│   │   └── PostView.tsx      # Social media post generation
│   ├── lib/                  # Core Logic & State
│   │   ├── store.ts          # Zustand Global Store
│   │   └── sidecar.ts        # AI Bridge & Mock Logic
│   ├── assets/               # Static Frontend Assets
│   ├── App.tsx               # Main Router/Switch
│   └── main.tsx              # Entry Point
├── src-tauri/                # Rust Backend (Tauri)
│   ├── src/                  # Rust Source Code
│   ├── icons/                # App Icons
│   ├── tauri.conf.json       # Tauri Configuration
│   ├── Cargo.toml            # Rust Dependencies
│   └── capabilities/         # Security Capabilities
├── public/                   # Static Public Assets
└── docs/                     # Project Documentation
```

## Critical Folders

| Directory   | Purpose                                                                     | Key Files                            |
| ----------- | --------------------------------------------------------------------------- | ------------------------------------ |
| `src/views` | Contains the 5 main application screens. Primary UI logic lives here.       | `SearchView.tsx`, `WorkflowView.tsx` |
| `src/lib`   | Contains the "Brain" of the frontend. State management and API handling.    | `store.ts`, `sidecar.ts`             |
| `src-tauri` | The native host environment. Handles OS interactions and window management. | `tauri.conf.json`                    |

## Entry Points

- **Frontend:** `src/main.tsx` - Bootstraps React and mounts `App`.
- **Backend:** `src-tauri/src/lib.rs` (or `main.rs`) - Bootstraps the Tauri runtime.
- **Logic:** `src/lib/sidecar.ts::initialize()` - Sets up the AI bridge.
