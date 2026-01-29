import { ChevronsUpDown } from "lucide-react";
import { useSessionStore } from "./store";

const providers = [
    { value: "groq", label: "Groq (Llama 3)" },
    { value: "openai", label: "OpenAI (GPT-4)" },
    { value: "anthropic", label: "Anthropic (Claude 3.5)" },
] as const;

export function ApiSelector() {
    const { apiProvider, setApiProvider } = useSessionStore();

    return (
        <div className="relative group">
            <button
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-300 bg-slate-800/50 hover:bg-slate-800 rounded-md border border-slate-700/50 transition-colors"
            >
                <span className="text-slate-400">API:</span>
                <span className="text-white">{providers.find(p => p.value === apiProvider)?.label}</span>
                <ChevronsUpDown className="w-3 h-3 text-slate-500" />
            </button>

            {/* Dropdown would go here, simplified for now to just cycle or use a standard select if needed. 
            For now, let's implement a simple native select overlay or a custom dropdown if we have time. 
            Native select is safest for "quick dev" in a shell. */}
            <select
                className="absolute inset-0 opacity-0 cursor-pointer"
                value={apiProvider}
                onChange={(e) => setApiProvider(e.target.value as any)}
            >
                {providers.map(p => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                ))}
            </select>
        </div>
    );
}
