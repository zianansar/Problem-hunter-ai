import { useStore, SolutionOption } from '../lib/store';
import { sidecar } from '../lib/sidecar';

function SolutionCard({ solution, isSelected, onSelect }: {
    solution: SolutionOption;
    isSelected: boolean;
    onSelect: () => void;
}) {
    const getComplexityColor = (complexity: string) => {
        switch (complexity) {
            case 'Simple': return 'text-green-400 bg-green-500/20';
            case 'Medium': return 'text-yellow-400 bg-yellow-500/20';
            case 'Advanced': return 'text-red-400 bg-red-500/20';
            default: return 'text-slate-400 bg-slate-500/20';
        }
    };

    return (
        <div
            onClick={onSelect}
            className={`bg-slate-800/50 backdrop-blur border rounded-2xl p-6 cursor-pointer transition-all hover:scale-[1.02] ${isSelected
                ? 'border-blue-500 ring-2 ring-blue-500/30 shadow-lg shadow-blue-500/20'
                : 'border-slate-700 hover:border-slate-600'
                }`}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-1">{solution.name}</h3>
                    <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getComplexityColor(solution.complexity)}`}>
                            {solution.complexity}
                        </span>
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-500/20 text-blue-300">
                            🔗 {solution.nodeCount || (1 + solution.nodes.dataSource.length + solution.nodes.processing.length + solution.nodes.ai.length + solution.nodes.output.length)} nodes
                        </span>
                        <span className="text-xs text-slate-500">⏱ {solution.estimatedTime}</span>
                    </div>
                </div>
                {isSelected && (
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">✓</span>
                    </div>
                )}
            </div>

            {/* Description */}
            <p className="text-sm text-slate-400 mb-4">{solution.description}</p>

            {/* Node Flow */}
            <div className="bg-slate-900/50 rounded-xl p-3 mb-4">
                <div className="text-xs text-slate-500 mb-2">WORKFLOW ARCHITECTURE</div>
                <div className="flex flex-wrap items-center gap-1 text-xs">
                    <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded">⚡ {solution.nodes.trigger}</span>
                    <span className="text-slate-600">→</span>
                    {solution.nodes.dataSource.slice(0, 2).map((node, i) => (
                        <span key={i}>
                            <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded">{node}</span>
                            {i < Math.min(solution.nodes.dataSource.length, 2) - 1 && <span className="text-slate-600 mx-1">→</span>}
                        </span>
                    ))}
                    {solution.nodes.dataSource.length > 2 && (
                        <span className="text-slate-500">+{solution.nodes.dataSource.length - 2} more</span>
                    )}
                    <span className="text-slate-600">→</span>
                    <span className="px-2 py-1 bg-yellow-500/20 text-yellow-300 rounded">
                        {solution.nodes.processing.length} processors
                    </span>
                    {solution.nodes.ai.length > 0 && (
                        <>
                            <span className="text-slate-600">→</span>
                            <span className="px-2 py-1 bg-pink-500/20 text-pink-300 rounded">🤖 AI</span>
                        </>
                    )}
                    <span className="text-slate-600">→</span>
                    <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded">
                        {solution.nodes.output.length} outputs
                    </span>
                </div>
            </div>

            {/* Benefits & Limitations */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <div className="text-xs text-slate-500 mb-1">BENEFITS</div>
                    <ul className="text-xs text-green-400 space-y-0.5">
                        {solution.benefits.slice(0, 3).map((b, i) => (
                            <li key={i}>✓ {b}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <div className="text-xs text-slate-500 mb-1">LIMITATIONS</div>
                    <ul className="text-xs text-orange-400 space-y-0.5">
                        {solution.limitations.slice(0, 2).map((l, i) => (
                            <li key={i}>• {l}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export function SolutionsView() {
    const {
        selectedProblem,
        solutionOptions,
        selectedSolution,
        selectSolution,
        setCurrentView,
        setError,
        isLoading,
        error
    } = useStore();

    if (!selectedProblem) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
                <p className="text-slate-400">No problem selected</p>
            </div>
        );
    }

    const handleSelectSolution = (solution: SolutionOption) => {
        selectSolution(solution);
        // Store the selection in sidecar for workflow generation
        if (selectedProblem) {
            (sidecar as any).setSolutionForProblem(selectedProblem.id, solution);
        }
    };

    const handleContinue = () => {
        if (selectedSolution) {
            setCurrentView('workflow');
        } else {
            setError('Please select a solution approach');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white mb-1">Choose Your Solution</h1>
                        <p className="text-slate-400">Select an automation approach for: <span className="text-blue-400">{selectedProblem.title}</span></p>
                    </div>
                    <button
                        onClick={() => setCurrentView('results')}
                        className="px-4 py-2 text-slate-400 hover:text-white transition-colors"
                    >
                        ← Back
                    </button>
                </div>

                {/* Problem Summary */}
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4 mb-8">
                    <blockquote className="text-sm text-slate-400 italic">
                        "{selectedProblem.originalText}"
                    </blockquote>
                </div>

                {/* Error */}
                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                        {error}
                    </div>
                )}

                {/* Solution Cards */}
                <div className="grid gap-6 mb-8">
                    {solutionOptions.map((solution) => (
                        <SolutionCard
                            key={solution.id}
                            solution={solution}
                            isSelected={selectedSolution?.id === solution.id}
                            onSelect={() => handleSelectSolution(solution)}
                        />
                    ))}
                </div>

                {/* Loading */}
                {isLoading && (
                    <div className="flex items-center justify-center py-8">
                        <div className="flex items-center gap-3 text-slate-400">
                            <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Loading solutions...
                        </div>
                    </div>
                )}

                {/* Continue Button */}
                {!isLoading && solutionOptions.length > 0 && (
                    <button
                        onClick={handleContinue}
                        disabled={!selectedSolution}
                        className={`w-full py-4 font-semibold rounded-xl transition-all ${selectedSolution
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40'
                            : 'bg-slate-700 text-slate-400 cursor-not-allowed'
                            }`}
                    >
                        {selectedSolution ? `Continue with ${selectedSolution.name}` : 'Select a solution to continue'}
                    </button>
                )}
            </div>
        </div>
    );
}
