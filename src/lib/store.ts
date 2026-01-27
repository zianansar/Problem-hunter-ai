import { create } from 'zustand';

export interface Problem {
    id: string;
    title: string;
    originalText: string;
    sourceUrl: string;
    sourcePlatform: 'reddit' | 'linkedin' | 'twitter';
    automationScore: number;
    skillMatch: string[];
    suggestedApproach: string;
}

export interface N8nNodes {
    trigger: string;
    dataSource: string[];
    processing: string[];
    ai: string[];
    output: string[];
}

export interface SolutionOption {
    id: string;
    name: string;
    description: string;
    complexity: 'Simple' | 'Medium' | 'Advanced';
    estimatedTime: string;
    nodeCount: number;
    nodes: N8nNodes;
    benefits: string[];
    limitations: string[];
}

interface AppState {
    // Settings
    apiKey: string;
    setApiKey: (key: string) => void;

    // Search
    selectedSources: ('reddit' | 'linkedin' | 'twitter')[];
    toggleSource: (source: 'reddit' | 'linkedin' | 'twitter') => void;
    targetIndustry: string;
    setTargetIndustry: (industry: string) => void;
    skills: string[];
    setSkills: (skills: string[]) => void;

    // Problems
    problems: Problem[];
    setProblems: (problems: Problem[]) => void;
    selectedProblem: Problem | null;
    selectProblem: (problem: Problem | null) => void;

    // Solution Options
    solutionOptions: SolutionOption[];
    setSolutionOptions: (options: SolutionOption[]) => void;
    selectedSolution: SolutionOption | null;
    selectSolution: (solution: SolutionOption | null) => void;

    // Nodes (kept for backward compat)
    suggestedNodes: N8nNodes | null;
    setSuggestedNodes: (nodes: N8nNodes | null) => void;

    // Generated content
    workflowJson: string;
    setWorkflowJson: (json: string) => void;
    linkedInPost: string;
    setLinkedInPost: (post: string) => void;

    // UI State
    currentView: 'search' | 'results' | 'solutions' | 'workflow' | 'post';
    setCurrentView: (view: 'search' | 'results' | 'solutions' | 'workflow' | 'post') => void;
    isLoading: boolean;
    setLoading: (loading: boolean) => void;
    error: string | null;
    setError: (error: string | null) => void;

    // Queue
    queuedProblems: Problem[];
    addToQueue: (problem: Problem) => void;
    removeFromQueue: (id: string) => void;

    // Solved Problems
    solvedProblemIds: string[];
    markProblemAsSolved: (id: string) => void;
    clearSolvedProblems: () => void;
}

export const useStore = create<AppState>((set) => ({
    // Settings
    apiKey: '',
    setApiKey: (key) => set({ apiKey: key }),

    // Search
    selectedSources: ['reddit'],
    toggleSource: (source) => set((state) => ({
        selectedSources: state.selectedSources.includes(source)
            ? state.selectedSources.filter(s => s !== source)
            : [...state.selectedSources, source]
    })),
    targetIndustry: '',
    setTargetIndustry: (industry) => set({ targetIndustry: industry }),
    skills: ['API Integration', 'Data Pipeline', 'Notification Systems'],
    setSkills: (skills) => set({ skills }),

    // Problems
    problems: [],
    setProblems: (problems) => set({ problems }),
    selectedProblem: null,
    selectProblem: (problem) => set({ selectedProblem: problem }),

    // Solution Options
    solutionOptions: [],
    setSolutionOptions: (options) => set({ solutionOptions: options }),
    selectedSolution: null,
    selectSolution: (solution) => set({ selectedSolution: solution, suggestedNodes: solution?.nodes || null }),

    // Nodes
    suggestedNodes: null,
    setSuggestedNodes: (nodes) => set({ suggestedNodes: nodes }),

    // Generated content
    workflowJson: '',
    setWorkflowJson: (json) => set({ workflowJson: json }),
    linkedInPost: '',
    setLinkedInPost: (post) => set({ linkedInPost: post }),

    // UI State
    currentView: 'search',
    setCurrentView: (view) => set({ currentView: view }),
    isLoading: false,
    setLoading: (loading) => set({ isLoading: loading }),
    error: null,
    setError: (error) => set({ error }),

    // Queue
    queuedProblems: [],
    addToQueue: (problem) => set((state) => ({
        queuedProblems: [...state.queuedProblems, problem]
    })),
    removeFromQueue: (id) => set((state) => ({
        queuedProblems: state.queuedProblems.filter(p => p.id !== id)
    })),

    // Solved Problems
    solvedProblemIds: JSON.parse(localStorage.getItem('problemhunter_solved_ids') || '[]'),
    markProblemAsSolved: (id) => set((state) => {
        const newSolvedIds = [...state.solvedProblemIds, id];
        localStorage.setItem('problemhunter_solved_ids', JSON.stringify(newSolvedIds));
        return { solvedProblemIds: newSolvedIds };
    }),
    clearSolvedProblems: () => set(() => {
        localStorage.removeItem('problemhunter_solved_ids');
        return { solvedProblemIds: [] };
    })
}));
