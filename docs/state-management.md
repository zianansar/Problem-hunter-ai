# State Management

The application state is managed globally using **Zustand** (`src/lib/store.ts`).

## Store Structure

The `AppState` interface is monolithic, handling all domain data and UI state in a single store.

### Slices

| Slice           | Description             | Key Properties                                          |
| --------------- | ----------------------- | ------------------------------------------------------- |
| **Settings**    | User configuration      | `apiKey`                                                |
| **Search**      | Filter criteria         | `selectedSources`, `targetIndustry`, `skills`           |
| **Problems**    | Found opportunities     | `problems: Problem[]`, `selectedProblem`                |
| **Solutions**   | Generated architectures | `solutionOptions: SolutionOption[]`, `selectedSolution` |
| **Nodes**       | n8n logic               | `suggestedNodes`                                        |
| **Content**     | Generated outputs       | `workflowJson`, `linkedInPost`                          |
| **UI State**    | Navigation & Loading    | `currentView`, `isLoading`, `error`                     |
| **Persistence** | Solved items tracking   | `solvedProblemIds` (Persisted to localStorage)          |

### Persistence Strategy

- **API Key**: Saved to `localStorage` ('problemhunter_api_key') inside `SearchView.tsx`.
- **Solved IDs**: Persisted via store middleware logic in `markProblemAsSolved`.
- **Other State**: Ephemeral (reset on reload).

## Interfaces

```typescript
interface Problem {
    id: string;
    title: string;
    originalText: string;
    automationScore: number;
    // ...
}

interface SolutionOption {
    id: string;
    complexity: 'Simple' | 'Medium' | 'Advanced';
    nodes: N8nNodes;
    // ...
}
```
