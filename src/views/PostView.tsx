import { useState } from 'react';
import { useStore } from '../lib/store';

export function PostView() {
    const { linkedInPost, setCurrentView, selectedProblem, clearSolvedProblems } = useStore();
    const [showCopyFeedback, setShowCopyFeedback] = useState(false);

    const handleCopy = () => {
        if (linkedInPost) {
            navigator.clipboard.writeText(linkedInPost);
            setShowCopyFeedback(true);

            // Wait for feedback to be visible then redirect
            setTimeout(() => {
                setShowCopyFeedback(false);
                handleNewSearch();
            }, 1500);
        }
    };

    const handleClearHistory = () => {
        if (confirm('Are you sure you want to clear your solved problems history? Previous problems may reappear in searches.')) {
            clearSolvedProblems();
            alert('History cleared!');
        }
    };

    const handleNewSearch = () => {
        setCurrentView('search');
        useStore.getState().setProblems([]);
        useStore.getState().selectProblem(null);
        useStore.getState().setSuggestedNodes(null);
        useStore.getState().setWorkflowJson('');
        useStore.getState().setLinkedInPost('');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-white mb-1">LinkedIn Post</h1>
                        <p className="text-slate-400">Ready to share your expertise</p>
                    </div>
                    <button
                        onClick={() => setCurrentView('workflow')}
                        className="px-4 py-2 text-slate-400 hover:text-white transition-colors"
                    >
                        ← Back
                    </button>
                </div>

                {/* Problem Reference */}
                {selectedProblem && (
                    <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4 mb-6">
                        <div className="text-xs text-slate-500 mb-1">SOLVING</div>
                        <div className="text-white font-medium">{selectedProblem.title}</div>
                    </div>
                )}

                {/* Post Content */}
                <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 mb-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                            Y
                        </div>
                        <div>
                            <div className="text-white font-semibold">Your Name</div>
                            <div className="text-sm text-slate-400">Automation Consultant • n8n Expert</div>
                        </div>
                    </div>

                    <div className="prose prose-invert max-w-none">
                        <pre className="whitespace-pre-wrap text-slate-200 font-sans text-sm leading-relaxed bg-transparent p-0 m-0">
                            {linkedInPost || ''}
                        </pre>
                    </div>
                </div>

                {/* Character Count */}
                <div className="text-right text-sm text-slate-500 mb-6">
                    {(linkedInPost || '').length} / 3000 characters
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                    <div className="flex-1 relative">
                        <button
                            onClick={handleCopy}
                            className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
                        >
                            📋 Copy to Clipboard
                        </button>
                        {showCopyFeedback && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/90 text-white text-xs rounded shadow-lg whitespace-nowrap animate-in fade-in zoom-in duration-200">
                                Copied!
                            </div>
                        )}
                    </div>
                    <button
                        onClick={handleNewSearch}
                        className="flex-1 py-3 bg-slate-700 text-white font-semibold rounded-xl hover:bg-slate-600 transition-all"
                    >
                        🎯 New Hunt
                    </button>
                </div>

                <div className="mt-4 flex justify-center">
                    <button
                        onClick={handleClearHistory}
                        className="text-xs text-slate-500 hover:text-red-400 transition-colors"
                    >
                        🗑️ Clear Solved History
                    </button>
                </div>

                {/* Success Message */}
                <div className="mt-8 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
                    <div className="flex items-center gap-3">
                        <span className="text-2xl">✅</span>
                        <div>
                            <div className="text-green-400 font-medium">Ready to Share!</div>
                            <div className="text-sm text-slate-400">
                                Paste this post to LinkedIn to showcase your automation expertise.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
