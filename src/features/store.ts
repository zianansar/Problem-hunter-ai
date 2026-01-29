import { create } from 'zustand';
import { Store } from '@tauri-apps/plugin-store';

// Types from legacy store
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

export interface SessionState {
    // New fields
    apiProvider: 'groq' | 'openai' | 'anthropic';

    // Legacy fields
    apiKey: string;
    selectedSources: ('reddit' | 'linkedin' | 'twitter')[];
    targetIndustry: string;
    skills: string[];

    problems: Problem[];
    selectedProblem: Problem | null;

    solutionOptions: SolutionOption[];
    selectedSolution: SolutionOption | null;
    suggestedNodes: N8nNodes | null;

    problem: string; // From simple draft
    solution: string; // From simple draft

    workflowJson: string | null;
    linkedInPost: string | null;
    facebookPost: string | null;

    currentView: 'search' | 'results' | 'solutions' | 'workflow' | 'post' | 'settings';

    // Solved Stats
    solvedProblemIds: string[];
    markProblemAsSolved: (id: string) => void;
    clearSolvedProblems: () => void;

    // Queue
    queuedProblems: Problem[];
    addToQueue: (problem: Problem) => void;
    removeFromQueue: (id: string) => void;

    isLoading: boolean;
    isInitialized: boolean;
    error: string | null;

    // Actions
    setApiKey: (key: string) => void;
    setApiProvider: (provider: 'groq' | 'openai' | 'anthropic') => void;
    toggleSource: (source: 'reddit' | 'linkedin' | 'twitter') => void;
    setTargetIndustry: (industry: string) => void;
    setSkills: (skills: string[]) => void;

    setProblems: (problems: Problem[]) => void;
    selectProblem: (problem: Problem | null) => void;

    setSolutionOptions: (options: SolutionOption[]) => void;
    selectSolution: (solution: SolutionOption | null) => void;
    setSuggestedNodes: (nodes: N8nNodes | null) => void;

    setProblem: (text: string) => void;
    setSolution: (text: string) => void;

    setWorkflowJson: (json: string | null) => void;
    setPosts: (li: string | null, fb: string | null) => void;
    setLinkedInPost: (post: string) => void; // Compat

    setCurrentView: (view: 'search' | 'results' | 'solutions' | 'workflow' | 'post' | 'settings') => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;

    initializeStore: () => Promise<void>;
    saveStore: () => Promise<void>;
}

const STORE_FILENAME = 'current_draft.json';
let store: Store | null = null;

export const useSessionStore = create<SessionState>((set, get) => ({
    apiProvider: 'groq',
    apiKey: '',
    selectedSources: ['reddit'],
    targetIndustry: '',
    skills: ['API Integration', 'Data Pipeline', 'Notification Systems'],

    problems: [],
    selectedProblem: null,

    solutionOptions: [],
    selectedSolution: null,
    suggestedNodes: null,

    problem: '',
    solution: '',

    workflowJson: null,
    linkedInPost: null,
    facebookPost: null,

    solvedProblemIds: [],

    queuedProblems: [],

    currentView: 'search',
    isLoading: true,
    isInitialized: false,
    error: null,

    setApiKey: (key) => { set({ apiKey: key }); get().saveStore(); },
    setApiProvider: (p) => { set({ apiProvider: p }); get().saveStore(); },

    toggleSource: (source) => {
        set((state) => ({
            selectedSources: state.selectedSources.includes(source)
                ? state.selectedSources.filter(s => s !== source)
                : [...state.selectedSources, source]
        }));
        get().saveStore();
    },

    setTargetIndustry: (i) => { set({ targetIndustry: i }); get().saveStore(); },
    setSkills: (s) => { set({ skills: s }); get().saveStore(); },

    setProblems: (p) => { set({ problems: p }); get().saveStore(); },
    selectProblem: (p) => { set({ selectedProblem: p }); get().saveStore(); },

    setSolutionOptions: (o) => { set({ solutionOptions: o }); get().saveStore(); },
    selectSolution: (s) => {
        set({ selectedSolution: s, suggestedNodes: s?.nodes || null });
        get().saveStore();
    },
    setSuggestedNodes: (n) => { set({ suggestedNodes: n }); get().saveStore(); },

    setProblem: (p) => { set({ problem: p }); get().saveStore(); },
    setSolution: (s) => { set({ solution: s }); get().saveStore(); },

    setWorkflowJson: (j) => { set({ workflowJson: j }); get().saveStore(); },
    setPosts: (li, fb) => { set({ linkedInPost: li, facebookPost: fb }); get().saveStore(); },
    setLinkedInPost: (p) => { set({ linkedInPost: p }); get().saveStore(); },

    setCurrentView: (v) => { set({ currentView: v }); get().saveStore(); },

    markProblemAsSolved: (id) => {
        const newIds = [...get().solvedProblemIds, id];
        set({ solvedProblemIds: newIds });
        get().saveStore();
    },
    clearSolvedProblems: () => {
        set({ solvedProblemIds: [] });
        get().saveStore();
    },

    addToQueue: (problem) => {
        set((state) => ({ queuedProblems: [...state.queuedProblems, problem] }));
        get().saveStore();
    },
    removeFromQueue: (id) => {
        set((state) => ({ queuedProblems: state.queuedProblems.filter(p => p.id !== id) }));
        get().saveStore();
    },

    setLoading: (l) => set({ isLoading: l }),
    setError: (e) => set({ error: e }),

    initializeStore: async () => {
        try {
            if (!store) {
                store = await Store.load(STORE_FILENAME);
            }
            if (!store) return;

            const val = await store.get<Partial<SessionState>>('session_state');
            if (val) {
                // Merge persisted state
                set({ ...val, isInitialized: true, isLoading: false });
            } else {
                set({ isInitialized: true, isLoading: false });
                get().saveStore();
            }
        } catch (e) {
            console.error(e);
            set({ isInitialized: true, isLoading: false });
        }
    },

    saveStore: async () => {
        if (!store) return;
        const state = get();
        // Persist pertinent fields
        const persistable = {
            apiProvider: state.apiProvider,
            apiKey: state.apiKey,
            selectedSources: state.selectedSources,
            targetIndustry: state.targetIndustry,
            skills: state.skills,
            problems: state.problems,
            selectedProblem: state.selectedProblem,
            solutionOptions: state.solutionOptions,
            selectedSolution: state.selectedSolution,
            problem: state.problem,
            solution: state.solution,
            workflowJson: state.workflowJson,
            linkedInPost: state.linkedInPost,
            facebookPost: state.facebookPost,
            currentView: state.currentView,
            solvedProblemIds: state.solvedProblemIds,
            queuedProblems: state.queuedProblems
        };
        await store.set('session_state', persistable);
        await store.save();
    }
}));
