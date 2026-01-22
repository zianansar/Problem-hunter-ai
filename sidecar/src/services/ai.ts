import Groq from 'groq-sdk';

export interface AnalyzedProblem {
    id: string;
    title: string;
    originalText: string;
    sourceUrl: string;
    sourcePlatform: 'reddit' | 'linkedin' | 'twitter';
    automationScore: number;
    skillMatch: string[];
    suggestedApproach: string;
}

export interface N8nNodeSuggestion {
    trigger: string;
    dataSource: string[];
    processing: string[];
    ai: string[];
    output: string[];
}

export interface WorkflowJson {
    name: string;
    nodes: any[];
    connections: Record<string, any>;
}

export class AIService {
    private client: Groq;

    constructor(apiKey: string) {
        this.client = new Groq({ apiKey });
    }

    async analyzeProblem(rawPosts: string[], skillProfile: string[]): Promise<AnalyzedProblem[]> {
        const response = await this.client.chat.completions.create({
            model: 'llama-3.1-70b-versatile',
            max_tokens: 4096,
            messages: [{
                role: 'user',
                content: `You are an automation problem analyst. Analyze these social media posts and identify the top 3 business problems that can be solved with n8n automation.

User Skills: ${skillProfile.join(', ')}

Posts to analyze:
${rawPosts.join('\n---\n')}

For each problem, return a JSON array with objects containing:
- id: unique UUID
- title: brief problem title
- originalText: the relevant quote from the post
- sourceUrl: placeholder URL
- sourcePlatform: one of "reddit", "linkedin", "twitter"
- automationScore: 1-10 rating of automation potential
- skillMatch: array of matching skills
- suggestedApproach: brief solution description

Return ONLY valid JSON array, no other text.`
            }]
        });

        const content = response.choices[0]?.message?.content;
        if (content) {
            try {
                return JSON.parse(content);
            } catch {
                return [];
            }
        }
        return [];
    }

    async suggestN8nNodes(problem: AnalyzedProblem): Promise<N8nNodeSuggestion> {
        const response = await this.client.chat.completions.create({
            model: 'llama-3.1-70b-versatile',
            max_tokens: 2048,
            messages: [{
                role: 'user',
                content: `Based on this automation problem, suggest n8n nodes for the solution:

Problem: ${problem.title}
Description: ${problem.suggestedApproach}

Return a JSON object with:
- trigger: the trigger node type
- dataSource: array of data source nodes
- processing: array of processing nodes (Code, IF, Set, etc.)
- ai: array of AI nodes if needed
- output: array of output nodes

Return ONLY valid JSON, no other text.`
            }]
        });

        const content = response.choices[0]?.message?.content;
        if (content) {
            try {
                return JSON.parse(content);
            } catch {
                return { trigger: 'Webhook', dataSource: [], processing: [], ai: [], output: [] };
            }
        }
        return { trigger: 'Webhook', dataSource: [], processing: [], ai: [], output: [] };
    }

    async generateWorkflowJson(problem: AnalyzedProblem, nodes: N8nNodeSuggestion): Promise<WorkflowJson> {
        const response = await this.client.chat.completions.create({
            model: 'llama-3.1-70b-versatile',
            max_tokens: 8192,
            messages: [{
                role: 'user',
                content: `Generate a complete n8n workflow JSON for this automation:

Problem: ${problem.title}
Description: ${problem.suggestedApproach}

Nodes to use:
- Trigger: ${nodes.trigger}
- Data Sources: ${nodes.dataSource.join(', ')}
- Processing: ${nodes.processing.join(', ')}
- AI: ${nodes.ai.join(', ')}
- Output: ${nodes.output.join(', ')}

Generate a valid n8n workflow JSON with proper node positions, connections, and placeholder credentials.
Return ONLY the JSON object, no other text.`
            }]
        });

        const content = response.choices[0]?.message?.content;
        if (content) {
            try {
                return JSON.parse(content);
            } catch {
                return { name: problem.title, nodes: [], connections: {} };
            }
        }
        return { name: problem.title, nodes: [], connections: {} };
    }

    async generateLinkedInPost(problem: AnalyzedProblem, nodes: N8nNodeSuggestion): Promise<string> {
        const response = await this.client.chat.completions.create({
            model: 'llama-3.1-70b-versatile',
            max_tokens: 1024,
            messages: [{
                role: 'user',
                content: `Generate a professional LinkedIn post about solving this automation problem:

Problem: ${problem.title}
Original complaint: "${problem.originalText}"
Solution nodes: ${nodes.trigger} → ${nodes.dataSource.join(' → ')} → ${nodes.processing.join(' → ')} → ${nodes.output.join(' → ')}

Write in a professional/technical tone with:
- Hook: attention-grabbing opening
- Problem elaboration
- Solution architecture using arrow notation (→)
- Results/benefits
- Soft CTA

Keep it engaging and under 1500 characters.`
            }]
        });

        const content = response.choices[0]?.message?.content;
        if (content) {
            return content;
        }
        return '';
    }
}
