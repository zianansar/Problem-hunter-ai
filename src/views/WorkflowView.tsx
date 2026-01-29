import { useState } from 'react';
import { useStore } from '../lib/store';
import { sidecar } from '../lib/sidecar';

export function WorkflowView() {
    const {
        selectedProblem,
        selectedSolution,
        suggestedNodes,
        workflowJson,
        setWorkflowJson,
        setCurrentView,
        setLoading,
        setError,
        isLoading,
        error,
        markProblemAsSolved
    } = useStore();

    const [showCopyFeedback, setShowCopyFeedback] = useState(false);

    if (!selectedProblem || !selectedSolution) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
                <p className="text-slate-400">No solution selected</p>
            </div>
        );
    }

    const handleGenerateWorkflow = async () => {
        setLoading(true);
        setError(null);

        try {
            const result = await (sidecar as any).generateWorkflow(selectedProblem, selectedSolution);
            setWorkflowJson(JSON.stringify(result.workflow, null, 2));
            markProblemAsSolved(selectedProblem.id);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to generate workflow');
        } finally {
            setLoading(false);
        }
    };

    const handleGeneratePost = async () => {
        setLoading(true);
        setError(null);

        try {
            const postResult = await sidecar.generatePost(selectedProblem, selectedSolution);
            useStore.getState().setLinkedInPost(postResult.post);
            setCurrentView('post');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to generate post');
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        if (workflowJson) {
            navigator.clipboard.writeText(workflowJson);
            setShowCopyFeedback(true);
            setTimeout(() => setShowCopyFeedback(false), 2000);
        }
    };

    const handleDownloadWorkflow = () => {
        const blob = new Blob([workflowJson || ''], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${selectedProblem.title.replace(/[^a-zA-Z0-9]/g, '_')}_workflow.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const getComplexityColor = (complexity: string) => {
        switch (complexity) {
            case 'Simple': return 'text-green-400 bg-green-500/20';
            case 'Medium': return 'text-yellow-400 bg-yellow-500/20';
            case 'Advanced': return 'text-red-400 bg-red-500/20';
            default: return 'text-slate-400 bg-slate-500/20';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white mb-1">Generate Workflow</h1>
                        <p className="text-slate-400 line-clamp-1">{selectedProblem.title}</p>
                    </div>
                    <button
                        onClick={() => setCurrentView('solutions')}
                        className="px-4 py-2 text-slate-400 hover:text-white transition-colors"
                    >
                        ← Back
                    </button>
                </div>

                {/* Selected Solution Summary */}
                <div className="bg-slate-800/50 backdrop-blur border border-blue-500/50 rounded-2xl p-6 mb-6">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <div className="text-xs text-slate-500 mb-1">SELECTED SOLUTION</div>
                            <h2 className="text-xl font-semibold text-white">{selectedSolution.name}</h2>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getComplexityColor(selectedSolution.complexity)}`}>
                            {selectedSolution.complexity}
                        </span>
                    </div>
                    <p className="text-sm text-slate-400 mb-4">{selectedSolution.description}</p>
                    <div className="text-xs text-slate-500">⏱ Estimated build time: {selectedSolution.estimatedTime}</div>
                </div>

                {/* Error */}
                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                        {error}
                    </div>
                )}

                {/* Node Flow Visualization */}
                <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 mb-6">
                    <h2 className="text-lg font-semibold text-white mb-4">Workflow Architecture</h2>

                    <div className="space-y-4">
                        {/* Trigger */}
                        <div className="flex items-center gap-3">
                            <div className="w-24 text-xs text-slate-500 text-right">TRIGGER</div>
                            <div className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-lg">
                                <span className="text-purple-300">⚡ {suggestedNodes?.trigger}</span>
                            </div>
                        </div>

                        {/* Data Sources */}
                        <div className="flex items-start gap-3">
                            <div className="w-24 text-xs text-slate-500 text-right pt-2">DATA</div>
                            <div className="flex flex-wrap gap-2">
                                {suggestedNodes?.dataSource.map((node, i) => (
                                    <div key={i} className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                                        <span className="text-blue-300">📥 {node}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Processing */}
                        <div className="flex items-start gap-3">
                            <div className="w-24 text-xs text-slate-500 text-right pt-2">PROCESS</div>
                            <div className="flex flex-wrap gap-2">
                                {suggestedNodes?.processing.map((node, i) => (
                                    <div key={i} className="px-4 py-2 bg-yellow-500/20 border border-yellow-500/30 rounded-lg">
                                        <span className="text-yellow-300">⚙️ {node}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* AI */}
                        {suggestedNodes?.ai && suggestedNodes.ai.length > 0 && (
                            <div className="flex items-start gap-3">
                                <div className="w-24 text-xs text-slate-500 text-right pt-2">AI</div>
                                <div className="flex flex-wrap gap-2">
                                    {suggestedNodes.ai.map((node, i) => (
                                        <div key={i} className="px-4 py-2 bg-pink-500/20 border border-pink-500/30 rounded-lg">
                                            <span className="text-pink-300">🤖 {node}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Output */}
                        <div className="flex items-start gap-3">
                            <div className="w-24 text-xs text-slate-500 text-right pt-2">OUTPUT</div>
                            <div className="flex flex-wrap gap-2">
                                {suggestedNodes?.output.map((node, i) => (
                                    <div key={i} className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
                                        <span className="text-green-300">📤 {node}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Workflow JSON */}
                {workflowJson && (
                    <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 mb-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-white">Generated n8n Workflow</h2>
                            <div className="flex gap-2">
                                <div className="relative">
                                    <button
                                        onClick={handleCopy}
                                        className="px-3 py-1.5 text-sm bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition-all"
                                    >
                                        📋 Copy
                                    </button>
                                    {showCopyFeedback && (
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/90 text-white text-xs rounded shadow-lg whitespace-nowrap animate-in fade-in zoom-in duration-200">
                                            Copied!
                                        </div>
                                    )}
                                </div>
                                <button
                                    onClick={handleDownloadWorkflow}
                                    className="px-3 py-1.5 text-sm bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition-all"
                                >
                                    💾 Download
                                </button>
                            </div>
                        </div>
                        <pre className="bg-slate-900 rounded-xl p-4 text-sm text-green-400 overflow-x-auto max-h-80 font-mono">
                            {workflowJson}
                        </pre>
                        <p className="text-xs text-slate-500 mt-3">
                            💡 Import this JSON into n8n via Settings → Import from File
                        </p>
                    </div>
                )}

                {/* Actions */}
                <div className="flex gap-4">
                    <button
                        onClick={handleGenerateWorkflow}
                        disabled={isLoading}
                        className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all disabled:opacity-50"
                    >
                        {isLoading ? 'Generating...' : workflowJson ? '🔄 Regenerate JSON' : '⚡ Generate n8n JSON'}
                    </button>
                    <button
                        onClick={handleGeneratePost}
                        disabled={isLoading || !workflowJson}
                        className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all disabled:opacity-50"
                    >
                        {isLoading ? 'Generating...' : '📝 Generate LinkedIn Post'}
                    </button>
                </div>
            </div>
        </div>
    );
}
