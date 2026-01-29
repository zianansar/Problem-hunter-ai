import { useEffect, useRef, useState } from 'react';
import { useStore } from '../lib/store';
import { sidecar } from '../lib/sidecar';

export function SearchView() {
    const {
        selectedSources,
        toggleSource,
        skills,
        setSkills,
        apiKey,
        setApiKey,
        setProblems,
        setCurrentView,
        setLoading,
        setError,
        isLoading,
        error,
        solvedProblemIds,
        targetIndustry,
        setTargetIndustry,
        apiProvider
    } = useStore();

    const abortRef = useRef<boolean>(false);
    const apiKeySaved = useRef<boolean>(false);

    const [status, setStatus] = useState<string>('');

    // Load saved API key on mount
    useEffect(() => {
        const savedKey = localStorage.getItem('problemhunter_api_key');
        if (savedKey) {
            setApiKey(savedKey);
            apiKeySaved.current = true;
        }
    }, [setApiKey]);

    const handleSaveApiKey = () => {
        if (apiKey) {
            localStorage.setItem('problemhunter_api_key', apiKey);
            apiKeySaved.current = true;
            alert('API key saved successfully!');
        }
    };

    const handleClearApiKey = () => {
        localStorage.removeItem('problemhunter_api_key');
        setApiKey('');
        apiKeySaved.current = false;
    };

    const handleSearch = async () => {
        if (!apiKey) {
            setError('Please enter your Groq API key');
            return;
        }
        if (selectedSources.length === 0) {
            setError('Please select at least one source');
            return;
        }

        abortRef.current = false;
        setLoading(true);
        setStatus('Initializing...');
        setError(null);

        try {
            await sidecar.start();
            await sidecar.initialize(apiKey);

            // Check if aborted
            if (abortRef.current) {
                setLoading(false);
                return;
            }

            const result = await sidecar.search(
                selectedSources,
                skills,
                solvedProblemIds,
                targetIndustry,
                apiProvider,
                (msg) => setStatus(msg)
            );

            // Check if aborted
            if (abortRef.current) {
                setLoading(false);
                return;
            }

            // We don't filter here anymore because the sidecar does it and guarantees a result
            setProblems(result.problems);
            setCurrentView('results');
        } catch (err) {
            console.error(err);
            if (!abortRef.current) {
                setError(err instanceof Error ? err.message : 'Search failed');
            }
        } finally {
            setLoading(false);
            setStatus('');
        }
    };

    const handleStopSearch = () => {
        abortRef.current = true;
        setLoading(false);
        setError('Search cancelled');
    };

    const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            const input = e.currentTarget;
            const value = input.value.trim();
            if (value && !skills.includes(value)) {
                setSkills([...skills, value]);
                input.value = '';
            }
        }
    };

    const handleRemoveSkill = (skill: string) => {
        setSkills(skills.filter(s => s !== skill));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-3">
                        ProblemHunter AI
                    </h1>
                    <p className="text-slate-400">
                        Discover automation opportunities from across the web
                    </p>
                </div>

                {/* API Key */}
                <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                        Groq API Key <span className="text-xs text-slate-500">(Free at console.groq.com)</span>
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="password"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="gsk_..."
                            className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        />
                        <button
                            onClick={handleSaveApiKey}
                            className="px-4 py-3 bg-green-600 hover:bg-green-500 text-white rounded-xl transition-all"
                            title="Save API key locally"
                        >
                            💾
                        </button>
                        {apiKey && (
                            <button
                                onClick={handleClearApiKey}
                                className="px-4 py-3 bg-red-600/50 hover:bg-red-500 text-white rounded-xl transition-all"
                                title="Clear saved API key"
                            >
                                🗑️
                            </button>
                        )}
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                        {localStorage.getItem('problemhunter_api_key') ? '✓ API key saved locally' : 'Click 💾 to save your key locally'}
                    </p>
                </div>

                {/* Source Selection */}
                <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-300 mb-3">
                        Select Sources
                    </label>
                    <div className="flex gap-3">
                        {(['reddit', 'linkedin', 'twitter'] as const).map((source) => (
                            <button
                                key={source}
                                onClick={() => toggleSource(source)}
                                disabled={isLoading}
                                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${selectedSources.includes(source)
                                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25'
                                    : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-slate-600'
                                    } disabled:opacity-50`}
                            >
                                {source.charAt(0).toUpperCase() + source.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Industry / Niche */}
                <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                        Target Industry / Niche <span className="text-xs text-slate-500">(Optional)</span>
                    </label>
                    <input
                        type="text"
                        value={targetIndustry}
                        onChange={(e) => setTargetIndustry(e.target.value)}
                        placeholder="e.g. Real Estate, Dentistry, E-commerce..."
                        disabled={isLoading}
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:opacity-50"
                    />
                </div>

                {/* Skills */}
                <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-300 mb-3">
                        Your Skills
                    </label>
                    <div className="flex flex-wrap gap-2 mb-3">
                        {skills.map((skill) => (
                            <span
                                key={skill}
                                className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-sm"
                            >
                                {skill}
                                <button
                                    onClick={() => handleRemoveSkill(skill)}
                                    className="ml-1 text-slate-500 hover:text-red-400"
                                    disabled={isLoading}
                                >
                                    ×
                                </button>
                            </span>
                        ))}
                    </div>
                    <input
                        type="text"
                        onKeyDown={handleAddSkill}
                        placeholder="Add skill and press Enter..."
                        disabled={isLoading}
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:opacity-50"
                    />
                </div>

                {/* Error */}
                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                        {error}
                    </div>
                )}

                {/* Search / Stop Button */}
                {isLoading ? (
                    <button
                        onClick={handleStopSearch}
                        className="w-full py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold rounded-xl shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all"
                    >
                        <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            {status || 'Stop Hunting'}
                        </span>
                    </button>
                ) : (
                    <button
                        onClick={handleSearch}
                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
                    >
                        🎯 Hunt for Problems
                    </button>
                )}
            </div>
        </div>
    );
}
