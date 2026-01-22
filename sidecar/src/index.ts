import * as readline from 'readline';
import { AIService, AnalyzedProblem, N8nNodeSuggestion } from './services/ai';
import { ScraperService, ScrapedPost } from './services/scraper';

interface IPCMessage {
    id: string;
    action: string;
    payload: any;
}

interface IPCResponse {
    id: string;
    success: boolean;
    data?: any;
    error?: string;
}

let aiService: AIService | null = null;
const scraperService = new ScraperService();

// In-memory storage (will be replaced with SQLite later)
const problemsCache: Map<string, AnalyzedProblem> = new Map();
const nodesCache: Map<string, N8nNodeSuggestion> = new Map();

function sendResponse(response: IPCResponse): void {
    console.log(JSON.stringify(response));
}

async function handleMessage(message: IPCMessage): Promise<void> {
    const { id, action, payload } = message;

    try {
        switch (action) {
            case 'init': {
                const { apiKey } = payload;
                aiService = new AIService(apiKey);
                sendResponse({ id, success: true, data: { initialized: true } });
                break;
            }

            case 'search': {
                if (!aiService) {
                    sendResponse({ id, success: false, error: 'AI service not initialized. Call init first.' });
                    return;
                }

                const { sources, skills } = payload as { sources: ('reddit' | 'linkedin' | 'twitter')[]; skills: string[] };

                // Scrape posts
                const posts: ScrapedPost[] = await scraperService.scrape(sources);

                // Analyze with AI
                const problems = await aiService.analyzeProblem(
                    posts.map(p => `[${p.platform}] ${p.text}\nURL: ${p.url}`),
                    skills
                );

                // Cache problems
                problems.forEach(p => problemsCache.set(p.id, p));

                sendResponse({ id, success: true, data: { problems } });
                break;
            }

            case 'suggestNodes': {
                if (!aiService) {
                    sendResponse({ id, success: false, error: 'AI service not initialized' });
                    return;
                }

                const { problemId } = payload;
                const problem = problemsCache.get(problemId);

                if (!problem) {
                    sendResponse({ id, success: false, error: 'Problem not found' });
                    return;
                }

                const nodes = await aiService.suggestN8nNodes(problem);
                nodesCache.set(problemId, nodes);

                sendResponse({ id, success: true, data: { nodes } });
                break;
            }

            case 'generateWorkflow': {
                if (!aiService) {
                    sendResponse({ id, success: false, error: 'AI service not initialized' });
                    return;
                }

                const { problemId } = payload;
                const problem = problemsCache.get(problemId);
                const nodes = nodesCache.get(problemId);

                if (!problem || !nodes) {
                    sendResponse({ id, success: false, error: 'Problem or nodes not found' });
                    return;
                }

                const workflow = await aiService.generateWorkflowJson(problem, nodes);
                sendResponse({ id, success: true, data: { workflow } });
                break;
            }

            case 'generatePost': {
                if (!aiService) {
                    sendResponse({ id, success: false, error: 'AI service not initialized' });
                    return;
                }

                const { problemId } = payload;
                const problem = problemsCache.get(problemId);
                const nodes = nodesCache.get(problemId);

                if (!problem || !nodes) {
                    sendResponse({ id, success: false, error: 'Problem or nodes not found' });
                    return;
                }

                const post = await aiService.generateLinkedInPost(problem, nodes);
                sendResponse({ id, success: true, data: { post } });
                break;
            }

            case 'getProblems': {
                const problems = Array.from(problemsCache.values());
                sendResponse({ id, success: true, data: { problems } });
                break;
            }

            default:
                sendResponse({ id, success: false, error: `Unknown action: ${action}` });
        }
    } catch (error) {
        sendResponse({
            id,
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
}

// IPC via stdin/stdout
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false
});

console.error('Sidecar started and ready');

rl.on('line', async (line) => {
    try {
        const message: IPCMessage = JSON.parse(line);
        await handleMessage(message);
    } catch (error) {
        console.error('Failed to parse message:', error);
    }
});

// Cleanup on exit
process.on('SIGINT', async () => {
    await scraperService.close();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    await scraperService.close();
    process.exit(0);
});
