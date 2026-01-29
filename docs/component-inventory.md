# Component Inventory

## UI Components

The application currently uses a **Zero-Component Architecture** approach, relying on inline Tailwind CSS within View components rather than shared reusable UI components.

### Views (Screens)

| View          | File                | Purpose                                                                       |
| ------------- | ------------------- | ----------------------------------------------------------------------------- |
| **Search**    | `SearchView.tsx`    | Source selection, API key entry, and search initiation.                       |
| **Results**   | `ResultsView.tsx`   | Displays list of found "problems" with automation scores.                     |
| **Solutions** | `SolutionsView.tsx` | Presents 3 solution variants (Simple/Medium/Advanced) for a selected problem. |
| **Workflow**  | `WorkflowView.tsx`  | Shows generated n8n workflow JSON and visual node graph.                      |
| **Post**      | `PostView.tsx`      | Generates social media content to pitch the solution.                         |

### Design System

- **Framework:** Tailwind CSS v4.0
- **Theme:** Dark Mode (Hardcoded Slate-900 gradients)
- **Typography:** System defaults via Tailwind
- **Icons:** `lucide-react` (imported in views)

### Reusable Elements (Identified Patterns)

While not extracted, these patterns repeat across views:
- **Gradient Buttons:** `bg-gradient-to-r from-blue-600 to-cyan-600`
- **Cards:** `bg-slate-800/50 border border-slate-700 rounded-xl`
- **Inputs:** `bg-slate-800/50 border border-slate-700 rounded-xl`

**Recommendation:** Consider extracting these into `src/components/ui/` using shadcn/ui or custom components for maintainability.
