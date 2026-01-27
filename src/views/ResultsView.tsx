import { useStore, Problem } from '../lib/store';
import { sidecar } from '../lib/sidecar';

function ProblemCard({ problem }: { problem: Problem }) {
    const { selectProblem, setCurrentView, setSolutionOptions, setLoading, setError, addToQueue } = useStore();

    const handleSelect = async () => {
        selectProblem(problem);
        setLoading(true);
        setError(null);

        try {
            // Get 3 solution options instead of just nodes
            const result = await (sidecar as any).getSolutionOptions(problem.id);
            setSolutionOptions(result.solutions);
            setCurrentView('solutions');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to get solution options');
        } finally {
            setLoading(false);
        }
    };

    const handleQueue = () => {
        addToQueue(problem);
    };

    const getPlatformIcon = (platform: string) => {
        switch (platform) {
            case 'reddit': return '🔗';
            case 'linkedin': return '💼';
            case 'twitter': return '🐦';
            default: return '🌐';
        }
    };

    const getScoreColor = (score: number) => {
        if (score >= 8) return 'text-green-400';
        if (score >= 5) return 'text-yellow-400';
        return 'text-orange-400';
    };

    return (
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 hover:border-blue-500/50 transition-all group">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                    <span className="text-xl">{getPlatformIcon(problem.sourcePlatform)}</span>
                    <span className="text-xs text-slate-500 uppercase tracking-wide">{problem.sourcePlatform}</span>
                </div>
                <div className={`text-2xl font-bold ${getScoreColor(problem.automationScore)}`}>
                    {problem.automationScore}/10
                </div>
            </div>

            <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                {problem.title}
            </h3>

            <blockquote className="text-sm text-slate-400 italic border-l-2 border-slate-600 pl-3 mb-4 line-clamp-3">
                "{problem.originalText}"
            </blockquote>

            <p className="text-sm text-slate-300 mb-4">
                {problem.suggestedApproach}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-5">
                {problem.skillMatch.map((skill) => (
                    <span key={skill} className="px-2 py-0.5 bg-blue-500/20 text-blue-300 text-xs rounded-md">
                        {skill}
                    </span>
                ))}
            </div>

            <div className="flex gap-2">
                <button
                    onClick={handleSelect}
                    className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                >
                    View Solutions →
                </button>
                <button
                    onClick={handleQueue}
                    className="px-4 py-2.5 bg-slate-700 text-slate-300 rounded-xl hover:bg-slate-600 transition-all"
                    title="Save for later"
                >
                    📑
                </button>
            </div>
        </div>
    );
}

export function ResultsView() {
    const { problems, setCurrentView, isLoading, error } = useStore();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-white mb-1">Problem Results</h1>
                        <p className="text-slate-400">{problems.length} problems discovered</p>
                    </div>
                    <button
                        onClick={() => setCurrentView('search')}
                        className="px-4 py-2 text-slate-400 hover:text-white transition-colors"
                    >
                        ← New Search
                    </button>
                </div>

                {/* Loading */}
                {isLoading && (
                    <div className="flex items-center justify-center py-20">
                        <div className="flex items-center gap-3 text-slate-400">
                            <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Loading solution options...
                        </div>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                        {error}
                    </div>
                )}

                {/* Problem Cards */}
                {!isLoading && (
                    <div className="grid gap-6">
                        {problems.map((problem) => (
                            <ProblemCard key={problem.id} problem={problem} />
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!isLoading && problems.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-slate-400">No problems found. Try different sources or skills.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
