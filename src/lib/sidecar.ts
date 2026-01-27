// Mock sidecar bridge with detailed solution options (10-30 nodes each)

interface SearchResult {
    problems: Problem[];
}

interface Problem {
    id: string;
    title: string;
    originalText: string;
    sourceUrl: string;
    sourcePlatform: 'reddit' | 'linkedin' | 'twitter';
    automationScore: number;
    skillMatch: string[];
    suggestedApproach: string;
}

interface N8nNodes {
    trigger: string;
    dataSource: string[];
    processing: string[];
    ai: string[];
    output: string[];
}

interface SolutionOption {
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

class MockSidecarBridge {
    private apiKey: string = '';
    private problems: Map<string, Problem> = new Map();
    private selectedSolutions: Map<string, SolutionOption> = new Map();

    async start(): Promise<void> {
        console.log('Sidecar bridge initialized (mock mode)');
    }

    async stop(): Promise<void> {
        console.log('Sidecar bridge stopped');
    }

    async initialize(apiKey: string): Promise<void> {
        this.apiKey = apiKey;
        console.log('API key set');
    }

    async search(sources: string[], skills: string[], ignoredIds: string[] = [], industry: string = ''): Promise<SearchResult> {
        await new Promise(resolve => setTimeout(resolve, 2000));

        const mockProblems: Problem[] = [];
        const industrySuffix = industry ? ` in ${industry}` : '';

        if (sources.includes('reddit')) {
            mockProblems.push({
                id: 'prob-1',
                title: `Manual Invoice Data Entry${industrySuffix} Taking 4+ Hours Weekly`,
                originalText: 'Every week I spend about 4 hours copying data from PDF invoices into our accounting system. There has to be a better way to do this!',
                sourceUrl: 'https://reddit.com/r/smallbusiness/example1',
                sourcePlatform: 'reddit',
                automationScore: 9,
                skillMatch: skills.slice(0, 2),
                suggestedApproach: 'PDF parsing with AI extraction → Data validation → Accounting API integration'
            });
        }

        if (sources.includes('linkedin')) {
            mockProblems.push({
                id: 'prob-2',
                title: `CRM Data Sync Across 5 Platforms${industrySuffix}`,
                originalText: 'Our sales team wastes so much time manually updating customer info across HubSpot, Salesforce, and 3 other tools. Anyone solved this?',
                sourceUrl: 'https://linkedin.com/post/example2',
                sourcePlatform: 'linkedin',
                automationScore: 8,
                skillMatch: skills.slice(0, 2),
                suggestedApproach: 'Webhook triggers → Data transformation → Multi-platform API sync with conflict resolution'
            });
        }

        if (sources.includes('twitter')) {
            mockProblems.push({
                id: 'prob-3',
                title: `Competitor Price Monitoring & Alerts${industrySuffix}`,
                originalText: 'I wish there was a way to automatically track competitor prices and alert me when they change. Manual checking is killing me 😩',
                sourceUrl: 'https://twitter.com/example/status/3',
                sourcePlatform: 'twitter',
                automationScore: 7,
                skillMatch: skills.slice(0, 1),
                suggestedApproach: 'Scheduled web scraping → Price comparison logic → Slack/Email notifications'
            });
        }

        // Filter out ignored IDs
        let filteredProblems = mockProblems.filter(p => !ignoredIds.includes(p.id));

        // INFINITE FALLBACK GENERATOR
        // If we filtered everything out, OR just to ensure we always have "fresh" content every day
        if (filteredProblems.length === 0) {
            const timestamp = Date.now();
            const dateStr = new Date().toLocaleDateString();

            const templates = [
                {
                    title: `Automated Lead Qualification${industrySuffix}`,
                    text: `We get so many leads${industry ? ` in the ${industry} space` : ''} but 80% are unqualified. Need a way to auto-score them based on their initial inquiry.`
                },
                {
                    title: `Social Media Content Repurposing${industrySuffix}`,
                    text: `Creating content for 5 different platforms for our ${industry || 'business'} is exhausting. Need to automate taking one video and cutting it into clips/posts.`
                },
                {
                    title: `Onboarding Automation${industrySuffix}`,
                    text: `New client onboarding takes 3 days of manual emails and doc signing. We need to streamline this flow.`
                },
                {
                    title: `Review Management System${industrySuffix}`,
                    text: `Tracking reviews across Google, Yelp, and industry-specific sites is impossible manually. Need a central dashboard.`
                }
            ];

            // Pick a random template based on timestamp to simulate "Daily" freshness but consistent for the session if needed
            // Actually, let's just make it random so they always get something new if they keep searching
            const randomTemplate = templates[Math.floor(Math.random() * templates.length)];

            const newProblem: Problem = {
                id: `daily-${timestamp}`,
                title: randomTemplate.title,
                originalText: randomTemplate.text,
                sourceUrl: `https://reddit.com/r/${industry ? industry.replace(/\s+/g, '') : 'automation'}/new`,
                sourcePlatform: 'reddit',
                automationScore: Math.floor(Math.random() * 3) + 7, // 7-9
                skillMatch: skills,
                suggestedApproach: 'AI Analysis → Automated Routing → Database Sync'
            };

            filteredProblems.push(newProblem);
        }

        filteredProblems.forEach(p => this.problems.set(p.id, p));
        return { problems: filteredProblems };
    }

    async getSolutionOptions(problemId: string): Promise<{ solutions: SolutionOption[] }> {
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Generate 3 detailed solution options with 10-30 nodes each
        const solutionsMap: Record<string, SolutionOption[]> = {
            'prob-1': [
                {
                    id: 'sol-1a',
                    name: 'Standard Invoice Processing Pipeline',
                    description: 'A robust 12-step automation using email triggers, PDF extraction, data validation, and multi-system output. Ideal for businesses with consistent invoice formats.',
                    complexity: 'Simple',
                    estimatedTime: '4-6 hours to build',
                    nodeCount: 12,
                    nodes: {
                        trigger: 'Email Trigger (IMAP)',
                        dataSource: [
                            'Read Binary File (Attachment)',
                            'Extract From File (PDF to Text)',
                            'HTTP Request (OCR Fallback API)'
                        ],
                        processing: [
                            'Code Node (Parse Invoice Structure)',
                            'Set Node (Normalize Fields)',
                            'IF Node (Validate Required Fields)',
                            'Split In Batches (Line Items)',
                            'Code Node (Calculate Totals)',
                            'Merge Node (Combine Results)'
                        ],
                        ai: [],
                        output: [
                            'Google Sheets (Invoice Log)',
                            'Slack Notification (Success)',
                            'Email (Confirmation to Sender)'
                        ]
                    },
                    benefits: ['Reliable for consistent formats', 'No AI costs', 'Fast processing', 'Full audit trail'],
                    limitations: ['Struggles with varied formats', 'Manual setup per vendor', 'No learning capability']
                },
                {
                    id: 'sol-1b',
                    name: 'AI-Powered Intelligent Document Processing',
                    description: 'A comprehensive 18-step automation with AI extraction, multi-format support, intelligent validation, error handling, and approval workflows. Handles any invoice format.',
                    complexity: 'Medium',
                    estimatedTime: '8-12 hours to build',
                    nodeCount: 18,
                    nodes: {
                        trigger: 'Email Trigger (IMAP)',
                        dataSource: [
                            'Read Binary File (Attachment)',
                            'Extract From File (PDF)',
                            'HTTP Request (OCR.space API)',
                            'HTTP Request (Vendor Database Lookup)'
                        ],
                        processing: [
                            'Switch Node (Route by File Type)',
                            'Code Node (Pre-process Text)',
                            'IF Node (Check for Attachments)',
                            'Set Node (Prepare AI Prompt)',
                            'Code Node (Parse AI Response)',
                            'IF Node (Confidence Check)',
                            'Code Node (Calculate Line Items)',
                            'Merge Node (Combine Streams)',
                            'Code Node (Final Validation)'
                        ],
                        ai: [
                            'Groq Node (Extract Invoice Fields)',
                            'Groq Node (Validate & Correct Data)',
                            'Groq Node (Categorize Expense Type)'
                        ],
                        output: [
                            'QuickBooks API (Create Invoice)',
                            'Airtable (Backup Database)',
                            'Slack (Rich Notification with Details)',
                            'Email (Weekly Summary Report)'
                        ]
                    },
                    benefits: ['Handles any format', 'Self-learning', 'High accuracy', '95%+ automation rate', 'Detailed logging'],
                    limitations: ['AI API costs (~$0.01-0.03/invoice)', 'Initial prompt tuning needed']
                },
                {
                    id: 'sol-1c',
                    name: 'Enterprise Invoice Processing Hub',
                    description: 'A complete 28-step enterprise solution with multi-channel ingestion, AI extraction, approval workflows, exception handling, multi-system sync, audit trails, and analytics dashboards.',
                    complexity: 'Advanced',
                    estimatedTime: '20-30 hours to build',
                    nodeCount: 28,
                    nodes: {
                        trigger: 'Email Trigger (IMAP)',
                        dataSource: [
                            'Read Binary File (Attachment)',
                            'Extract From File (PDF)',
                            'HTTP Request (Document AI OCR)',
                            'HTTP Request (Vendor Master API)',
                            'PostgreSQL (Fetch Existing Records)',
                            'HTTP Request (Currency Exchange API)',
                            'HTTP Request (Tax Rate Lookup)'
                        ],
                        processing: [
                            'Switch Node (Route by Document Type)',
                            'IF Node (Duplicate Check)',
                            'Code Node (Normalize Vendor Info)',
                            'Code Node (Extract Line Items)',
                            'Set Node (Apply Business Rules)',
                            'IF Node (Amount Threshold Check)',
                            'Wait Node (Manager Approval)',
                            'Code Node (Apply Tax Calculations)',
                            'Code Node (Currency Conversion)',
                            'Merge Node (Combine All Data)',
                            'IF Node (Budget Check)',
                            'Error Trigger (Handle Failures)',
                            'Code Node (Generate Audit Entry)'
                        ],
                        ai: [
                            'Groq Node (Intelligent Field Extraction)',
                            'Groq Node (Data Validation & Correction)',
                            'Groq Node (Expense Categorization)',
                            'Groq Node (Anomaly Detection)',
                            'Groq Node (Generate Summary)'
                        ],
                        output: [
                            'QuickBooks API (Create Invoice)',
                            'Xero API (Mirror Entry)',
                            'PostgreSQL (Audit Log)',
                            'PostgreSQL (Analytics Table)',
                            'Slack (Real-time Dashboard)',
                            'Email (Approval Request)',
                            'Webhook (BI Dashboard Update)',
                            'Google Sheets (Executive Report)'
                        ]
                    },
                    benefits: ['Enterprise-ready', 'Full compliance', 'Multi-currency', 'Approval workflows', 'Complete audit trail', 'Real-time dashboards', 'Exception handling'],
                    limitations: ['Complex initial setup', 'Requires database infrastructure', 'Higher maintenance overhead']
                }
            ],
            'prob-2': [
                {
                    id: 'sol-2a',
                    name: 'Master CRM Broadcast Sync',
                    description: 'A 14-step one-way sync from your primary CRM (HubSpot) to all secondary platforms. Simple, reliable, and easy to debug.',
                    complexity: 'Simple',
                    estimatedTime: '5-7 hours to build',
                    nodeCount: 14,
                    nodes: {
                        trigger: 'HubSpot Trigger (Contact Updated)',
                        dataSource: [
                            'HubSpot Node (Get Full Contact)',
                            'HubSpot Node (Get Associated Companies)',
                            'HubSpot Node (Get Recent Activities)'
                        ],
                        processing: [
                            'Code Node (Normalize Contact Data)',
                            'Set Node (Map to Universal Schema)',
                            'IF Node (Check Required Fields)',
                            'Switch Node (Route by Contact Type)',
                            'Code Node (Transform for Each Platform)',
                            'Split In Batches (Rate Limiting)'
                        ],
                        ai: [],
                        output: [
                            'Salesforce Node (Upsert Contact)',
                            'Pipedrive Node (Update Person)',
                            'Airtable Node (Backup Record)',
                            'Slack Notification (Sync Summary)',
                            'Google Sheets (Sync Log)'
                        ]
                    },
                    benefits: ['Clear data hierarchy', 'No conflict issues', 'Easy to troubleshoot', 'Fast sync times'],
                    limitations: ['One-way only', 'Changes in other CRMs not captured', 'Single source dependency']
                },
                {
                    id: 'sol-2b',
                    name: 'Bi-Directional Smart Sync Engine',
                    description: 'A comprehensive 22-step two-way sync with conflict detection, field-level merging, change tracking, and intelligent resolution. Works across all 5 CRMs.',
                    complexity: 'Medium',
                    estimatedTime: '12-16 hours to build',
                    nodeCount: 22,
                    nodes: {
                        trigger: 'Webhook (Multi-Source Receiver)',
                        dataSource: [
                            'HubSpot Node (Get Contact)',
                            'Salesforce Node (Query Contact)',
                            'HTTP Request (Pipedrive API)',
                            'HTTP Request (Zoho API)',
                            'HTTP Request (Monday API)',
                            'PostgreSQL (Get Last Sync State)'
                        ],
                        processing: [
                            'Code Node (Identify Source)',
                            'Code Node (Normalize to Universal Schema)',
                            'IF Node (Is This a New Record)',
                            'Switch Node (Route by Change Type)',
                            'Code Node (Field-Level Diff)',
                            'Code Node (Conflict Detection)',
                            'IF Node (Has Conflicts)',
                            'Merge Node (Combine Changes)',
                            'Code Node (Apply Merge Rules)',
                            'Set Node (Prepare Updates)',
                            'PostgreSQL (Store Sync State)'
                        ],
                        ai: [
                            'Groq Node (Resolve Complex Conflicts)',
                            'Groq Node (Deduplicate Entries)'
                        ],
                        output: [
                            'HubSpot Node (Update)',
                            'Salesforce Node (Update)',
                            'HTTP Request (Pipedrive Update)',
                            'PostgreSQL (Audit Log)',
                            'Slack (Conflict Alerts)'
                        ]
                    },
                    benefits: ['True bi-directional', 'Smart conflict resolution', 'Field-level tracking', 'Complete history', 'AI-powered merge'],
                    limitations: ['Complex debugging', 'Requires sync state DB', 'Potential for loops if misconfigured']
                },
                {
                    id: 'sol-2c',
                    name: 'Enterprise Data Hub Architecture',
                    description: 'A full 30-step central data hub solution where all CRMs sync through a master database. Includes deduplication, data quality scoring, automated enrichment, and real-time dashboards.',
                    complexity: 'Advanced',
                    estimatedTime: '25-35 hours to build',
                    nodeCount: 30,
                    nodes: {
                        trigger: 'Schedule Trigger (Every 5 min)',
                        dataSource: [
                            'HubSpot Node (List Recent Changes)',
                            'Salesforce Node (Query Modified)',
                            'HTTP Request (Pipedrive Changelog)',
                            'HTTP Request (Zoho Recent)',
                            'HTTP Request (Monday Items)',
                            'PostgreSQL (Get Last Sync Timestamp)',
                            'HTTP Request (Clearbit Enrichment)',
                            'HTTP Request (Hunter.io Validation)'
                        ],
                        processing: [
                            'Merge Node (Combine All Sources)',
                            'Code Node (Normalize Schema)',
                            'Code Node (Calculate Data Hash)',
                            'IF Node (Has Changes)',
                            'Code Node (Deduplicate Candidates)',
                            'Switch Node (CRUD Router)',
                            'Code Node (Validate Required Fields)',
                            'Code Node (Score Data Quality)',
                            'IF Node (Quality Threshold)',
                            'Code Node (Apply Master Rules)',
                            'Code Node (Generate Change Delta)',
                            'Error Trigger (Handle Failures)',
                            'Wait Node (Batch Window)'
                        ],
                        ai: [
                            'Groq Node (Entity Resolution)',
                            'Groq Node (Data Quality Analysis)',
                            'Groq Node (Smart Field Merge)',
                            'Groq Node (Suggest Enrichments)'
                        ],
                        output: [
                            'PostgreSQL (Central Hub Insert)',
                            'PostgreSQL (History Table)',
                            'HubSpot Node (Sync Back)',
                            'Salesforce Node (Sync Back)',
                            'HTTP Request (Pipedrive Sync)',
                            'HTTP Request (Zoho Sync)',
                            'HTTP Request (Monday Sync)',
                            'Slack (Real-time Dashboard)',
                            'Email (Daily Quality Report)',
                            'Webhook (BI Dashboard)'
                        ]
                    },
                    benefits: ['Ultimate data integrity', 'Single source of truth', 'AI deduplication', 'Data enrichment', 'Quality scoring', 'Scales infinitely', 'Complete audit trail'],
                    limitations: ['Requires PostgreSQL infrastructure', 'Most complex setup', 'Higher ongoing cost', 'Needs monitoring']
                }
            ],
            'prob-3': [
                {
                    id: 'sol-3a',
                    name: 'Basic Competitor Price Tracker',
                    description: 'A straightforward 10-step price monitoring system with scheduled scraping, comparison logic, and multi-channel alerts.',
                    complexity: 'Simple',
                    estimatedTime: '3-5 hours to build',
                    nodeCount: 10,
                    nodes: {
                        trigger: 'Schedule Trigger (Every 6 hours)',
                        dataSource: [
                            'HTTP Request (Competitor 1 Page)',
                            'HTTP Request (Competitor 2 Page)',
                            'HTTP Request (Competitor 3 Page)',
                            'Google Sheets (Your Current Prices)'
                        ],
                        processing: [
                            'HTML Extract (Parse Prices)',
                            'Code Node (Normalize Price Format)',
                            'Code Node (Calculate Differences)',
                            'IF Node (Significant Change?)'
                        ],
                        ai: [],
                        output: [
                            'Google Sheets (Price History)',
                            'Slack (Price Alert)',
                            'Email (Daily Summary)'
                        ]
                    },
                    benefits: ['Quick to implement', 'Low cost', 'Easy to maintain', 'Works for static sites'],
                    limitations: ['Breaks if site changes', 'No JavaScript rendering', 'Manual selector updates']
                },
                {
                    id: 'sol-3b',
                    name: 'Smart Price Intelligence System',
                    description: 'A powerful 20-step system with browser automation, historical tracking, trend analysis, smart thresholds, and AI-powered insights.',
                    complexity: 'Medium',
                    estimatedTime: '10-14 hours to build',
                    nodeCount: 20,
                    nodes: {
                        trigger: 'Schedule Trigger (Every 4 hours)',
                        dataSource: [
                            'HTTP Request (API-based prices)',
                            'Execute Command (Puppeteer Script)',
                            'HTTP Request (Competitor 1)',
                            'HTTP Request (Competitor 2)',
                            'HTTP Request (Competitor 3)',
                            'Airtable (Your Product Catalog)',
                            'Airtable (Historical Prices)'
                        ],
                        processing: [
                            'Merge Node (Combine Sources)',
                            'Code Node (Parse & Normalize)',
                            'Code Node (Match Products)',
                            'Code Node (Calculate % Changes)',
                            'Code Node (7-Day Trend Analysis)',
                            'IF Node (Alert Threshold)',
                            'Switch Node (Alert Priority)',
                            'Code Node (Generate Insights)'
                        ],
                        ai: [
                            'Groq Node (Trend Analysis)',
                            'Groq Node (Competitive Positioning)',
                            'Groq Node (Price Recommendation)'
                        ],
                        output: [
                            'Airtable (Update Price DB)',
                            'Slack (Priority Alerts)',
                            'Email (Weekly Analytics)',
                            'Webhook (Dashboard Update)'
                        ]
                    },
                    benefits: ['Handles dynamic sites', 'AI-powered insights', 'Trend analysis', 'Smart prioritization', 'Historical tracking'],
                    limitations: ['Puppeteer resource heavy', 'Some anti-bot measures', 'AI costs for analysis']
                },
                {
                    id: 'sol-3c',
                    name: 'Enterprise Competitive Intelligence Platform',
                    description: 'A comprehensive 26-step platform with multi-source monitoring, ML-powered predictions, automated repricing recommendations, executive dashboards, and full market analysis.',
                    complexity: 'Advanced',
                    estimatedTime: '20-28 hours to build',
                    nodeCount: 26,
                    nodes: {
                        trigger: 'Schedule Trigger (Hourly)',
                        dataSource: [
                            'HTTP Request (Price API 1)',
                            'HTTP Request (Price API 2)',
                            'Execute Command (Puppeteer Multi-site)',
                            'Google Sheets (Your Catalog)',
                            'PostgreSQL (Historical Data)',
                            'HTTP Request (Market Index API)',
                            'HTTP Request (Currency Rates)',
                            'HTTP Request (Demand Signals API)'
                        ],
                        processing: [
                            'Merge Node (Combine All Sources)',
                            'Code Node (Unified Schema)',
                            'Code Node (Product Matching)',
                            'Code Node (Price Normalization)',
                            'Code Node (Statistical Analysis)',
                            'Code Node (Trend Calculation)',
                            'Code Node (Elasticity Modeling)',
                            'Switch Node (Priority Router)',
                            'IF Node (Anomaly Detection)',
                            'Code Node (Recommendation Engine)',
                            'Error Trigger (Scraping Failures)'
                        ],
                        ai: [
                            'Groq Node (Price Prediction Model)',
                            'Groq Node (Market Sentiment)',
                            'Groq Node (Competitor Strategy Analysis)',
                            'Groq Node (Executive Summary Generator)'
                        ],
                        output: [
                            'PostgreSQL (Data Warehouse)',
                            'PostgreSQL (Predictions Table)',
                            'Slack (Real-time Alerts)',
                            'Email (Executive Report)',
                            'Webhook (BI Dashboard)',
                            'Google Sheets (Repricing Actions)',
                            'Notion (Competitor Profiles)',
                            'HTTP Request (Pricing Engine API)'
                        ]
                    },
                    benefits: ['Complete market intelligence', 'Predictive analytics', 'Auto repricing rules', 'Executive dashboards', 'ML-powered insights', 'Full competitor profiles'],
                    limitations: ['Complex infrastructure', 'Highest setup investment', 'Requires data engineering', 'Ongoing tuning needed']
                }
            ]
        };

        // Default solutions for unknown problems (10-30 nodes each)
        const defaultSolutions: SolutionOption[] = [
            {
                id: 'sol-def-a',
                name: 'Standard Automation Pipeline',
                description: 'A solid 12-step automation with proper data handling, validation, and multi-channel output.',
                complexity: 'Simple',
                estimatedTime: '4-6 hours',
                nodeCount: 12,
                nodes: {
                    trigger: 'Webhook',
                    dataSource: [
                        'HTTP Request (Primary API)',
                        'HTTP Request (Secondary API)',
                        'Google Sheets (Reference Data)'
                    ],
                    processing: [
                        'Code Node (Parse Response)',
                        'Set Node (Normalize Data)',
                        'IF Node (Validate Fields)',
                        'Switch Node (Route by Type)',
                        'Merge Node (Combine Streams)'
                    ],
                    ai: [],
                    output: [
                        'Airtable (Store Results)',
                        'Slack (Notifications)',
                        'Email (Summary)',
                        'Google Sheets (Log)'
                    ]
                },
                benefits: ['Reliable foundation', 'Easy to extend', 'Good error visibility'],
                limitations: ['No AI enhancement', 'Manual edge cases']
            },
            {
                id: 'sol-def-b',
                name: 'AI-Enhanced Smart Automation',
                description: 'A comprehensive 20-step solution with AI processing, intelligent routing, error handling, and detailed analytics.',
                complexity: 'Medium',
                estimatedTime: '10-14 hours',
                nodeCount: 20,
                nodes: {
                    trigger: 'Webhook',
                    dataSource: [
                        'HTTP Request (Primary API)',
                        'HTTP Request (Secondary API)',
                        'HTTP Request (Enrichment API)',
                        'PostgreSQL (Reference Data)',
                        'Airtable (Configuration)'
                    ],
                    processing: [
                        'Code Node (Initial Parse)',
                        'IF Node (Data Quality Check)',
                        'Code Node (Transform Schema)',
                        'Switch Node (Route by Category)',
                        'Code Node (Business Logic)',
                        'IF Node (Threshold Check)',
                        'Merge Node (Combine Results)',
                        'Error Trigger (Handle Failures)'
                    ],
                    ai: [
                        'Groq Node (Intelligent Processing)',
                        'Groq Node (Data Enrichment)',
                        'Groq Node (Quality Validation)'
                    ],
                    output: [
                        'PostgreSQL (Store Results)',
                        'Airtable (Backup)',
                        'Slack (Real-time Alerts)',
                        'Email (Daily Digest)'
                    ]
                },
                benefits: ['AI-powered accuracy', 'Self-improving', 'Comprehensive logging', 'Smart error handling'],
                limitations: ['AI API costs', 'More complex debugging']
            },
            {
                id: 'sol-def-c',
                name: 'Enterprise-Grade Automation Hub',
                description: 'A full 28-step enterprise solution with multi-source ingestion, AI pipeline, approval workflows, complete audit trails, and executive dashboards.',
                complexity: 'Advanced',
                estimatedTime: '20-30 hours',
                nodeCount: 28,
                nodes: {
                    trigger: 'Webhook',
                    dataSource: [
                        'HTTP Request (Primary API)',
                        'HTTP Request (Secondary API)',
                        'HTTP Request (Tertiary API)',
                        'PostgreSQL (Master Data)',
                        'HTTP Request (Enrichment Service)',
                        'Google Sheets (Config)',
                        'Airtable (Rules Engine)'
                    ],
                    processing: [
                        'Code Node (Unified Parser)',
                        'IF Node (Duplicate Check)',
                        'Code Node (Schema Transform)',
                        'Switch Node (Multi-Route)',
                        'Code Node (Business Rules)',
                        'IF Node (Amount Threshold)',
                        'Wait Node (Approval Queue)',
                        'Code Node (Apply Policies)',
                        'Code Node (Calculate Metrics)',
                        'Merge Node (Final Combine)',
                        'IF Node (Quality Gate)',
                        'Error Trigger (Exception Handler)',
                        'Code Node (Audit Entry)'
                    ],
                    ai: [
                        'Groq Node (Intelligent Extraction)',
                        'Groq Node (Classification)',
                        'Groq Node (Anomaly Detection)',
                        'Groq Node (Summary Generation)'
                    ],
                    output: [
                        'PostgreSQL (Primary Store)',
                        'PostgreSQL (Audit Table)',
                        'PostgreSQL (Analytics)',
                        'Slack (Dashboard Channel)',
                        'Email (Approval Requests)',
                        'Email (Executive Summary)',
                        'Webhook (BI Platform)',
                        'Google Sheets (Reports)'
                    ]
                },
                benefits: ['Enterprise-ready', 'Full compliance', 'Approval workflows', 'Complete traceability', 'Executive visibility', 'Infinitely scalable'],
                limitations: ['Complex infrastructure', 'Requires PostgreSQL', 'Higher maintenance']
            }
        ];

        return { solutions: solutionsMap[problemId] || defaultSolutions };
    }

    async generateWorkflow(problemOrId: string | Problem, solutionOrId: string | SolutionOption): Promise<{ workflow: any }> {
        await new Promise(resolve => setTimeout(resolve, 2000));

        let problem: Problem | undefined;
        let solution: SolutionOption | undefined;

        if (typeof problemOrId === 'string') {
            problem = this.problems.get(problemOrId);
        } else {
            problem = problemOrId;
        }

        if (typeof solutionOrId === 'string') {
            solution = this.selectedSolutions.get(solutionOrId);
        } else {
            solution = solutionOrId;
        }

        const nodes = solution?.nodes;

        if (!nodes || !problem || !solution) {
            console.error('Missing problem or solution data for workflow generation', { problem, solution });
            return { workflow: { name: 'Error: Missing Data', nodes: [], connections: {} } };
        }

        // Use Groq to generate intelligent n8n workflow
        if (this.apiKey) {
            try {
                const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.apiKey}`
                    },
                    body: JSON.stringify({
                        model: 'llama3-70b-8192',
                        messages: [
                            {
                                role: 'system',
                                content: `You are an expert n8n workflow developer. Generate a valid n8n workflow JSON object.
RULES:
1. Return ONLY the raw JSON object. No markdown.
2. The JSON must follow the standard n8n schema with "nodes" (array) and "connections" (object).
3. Use standard n8n-nodes-base types.
4. Ensure all node "name" fields are unique.
5. Use UUIDs or unique strings for "id".
6. Do NOT use "pinData".
7. Connect nodes logically.`
                            },
                            {
                                role: 'user',
                                content: `Problem: ${problem.title}
Solution: ${solution.description}

Architecture:
Trigger: ${solution.nodes.trigger}
Data Sources: ${solution.nodes.dataSource.join(', ')}
Processing: ${solution.nodes.processing.join(', ')}
Output: ${solution.nodes.output.join(', ')}

Generate clean n8n workflow JSON.`
                            }
                        ],
                        temperature: 0.1
                    })
                });

                const data = await response.json();

                if (data.error) {
                    throw new Error(`Groq API Error: ${data.error.message}`);
                }

                let content = data.choices?.[0]?.message?.content || '{}';
                content = content.replace(/```json\n?|```/g, '').trim();

                let workflow;
                try {
                    workflow = JSON.parse(content);
                } catch (e) {
                    console.error("Failed to parse AI JSON", content);
                    throw new Error("Invalid JSON from AI");
                }

                // Validate workflow structure
                if (!workflow.nodes || !Array.isArray(workflow.nodes) || workflow.nodes.length === 0) {
                    throw new Error("AI generated empty or invalid workflow structure");
                }

                if (!workflow.meta) {
                    workflow.meta = {
                        instanceId: 'problemhunter-ai-groq',
                        generatedAt: new Date().toISOString()
                    };
                }
                return { workflow };
            } catch (error) {
                console.error("Groq generation failed, using fallback:", error);
            }
        }

        // Generate n8n-compatible workflow (fallback)
        const workflowNodes: any[] = [];
        const connections: Record<string, any> = {};
        const nodeCounts: Record<string, number> = {};
        let xPos = 250;
        let yPos = 300;

        const addNode = (name: string, type: string, params: any = {}) => {
            // Clean name but don't number it unless duplicate
            let cleanName = name.replace(/[^a-zA-Z0-9 -]/g, '').trim().substring(0, 100);
            if (!cleanName) cleanName = "Node";

            if (!nodeCounts[cleanName]) nodeCounts[cleanName] = 0;
            nodeCounts[cleanName]++;

            // Only append number if it's the 2nd+ occurrence
            const uniqueName = nodeCounts[cleanName] > 1 ? `${cleanName} ${nodeCounts[cleanName]}` : cleanName;

            // Generate valid UUID
            const id = crypto.randomUUID ? crypto.randomUUID() : `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

            workflowNodes.push({
                parameters: params,
                id: id,
                name: uniqueName,
                type: type,
                typeVersion: 1,
                position: [xPos, yPos]
            });

            xPos += 250;
            if (xPos > 1400) {
                xPos = 250;
                yPos += 200;
            }
            return uniqueName;
        };

        // Build node chain
        const nodeNames: string[] = [];

        // 1. Trigger node
        let triggerType = 'n8n-nodes-base.manualTrigger';
        let triggerParams: any = {};

        if (nodes.trigger.toLowerCase().includes('webhook')) {
            triggerType = 'n8n-nodes-base.webhook';
            triggerParams = { path: 'workflow-trigger', responseMode: 'onReceived' };
        } else if (nodes.trigger.toLowerCase().includes('schedule')) {
            triggerType = 'n8n-nodes-base.scheduleTrigger';
            triggerParams = { rule: { interval: [{}] } };
        } else if (nodes.trigger.toLowerCase().includes('email')) {
            triggerType = 'n8n-nodes-base.emailReadImap';
            triggerParams = {};
        }

        nodeNames.push(addNode(nodes.trigger, triggerType, triggerParams));

        // 2. Data source nodes
        for (const ds of nodes.dataSource) {
            let nodeType = 'n8n-nodes-base.httpRequest';
            let params: any = { method: 'GET', url: 'https://api.example.com/data' };

            if (ds.toLowerCase().includes('sheets') || ds.toLowerCase().includes('google')) {
                nodeType = 'n8n-nodes-base.googleSheets';
                params = { operation: 'read' };
            } else if (ds.toLowerCase().includes('airtable')) {
                nodeType = 'n8n-nodes-base.airtable';
                params = { operation: 'list' };
            } else if (ds.toLowerCase().includes('postgresql') || ds.toLowerCase().includes('database')) {
                nodeType = 'n8n-nodes-base.postgres';
                params = { operation: 'executeQuery', query: 'SELECT * FROM data' };
            } else if (ds.toLowerCase().includes('hubspot')) {
                nodeType = 'n8n-nodes-base.hubspot';
                params = { operation: 'get', resource: 'contact' };
            } else if (ds.toLowerCase().includes('salesforce')) {
                nodeType = 'n8n-nodes-base.salesforce';
                params = { operation: 'get', resource: 'contact' };
            } else if (ds.toLowerCase().includes('read') || ds.toLowerCase().includes('file')) {
                nodeType = 'n8n-nodes-base.readBinaryFiles';
                params = {};
            }

            nodeNames.push(addNode(ds, nodeType, params));
        }

        // 3. Processing nodes
        for (const proc of nodes.processing) {
            let nodeType = 'n8n-nodes-base.noOp';
            let params: any = {};

            if (proc.toLowerCase().includes('code')) {
                nodeType = 'n8n-nodes-base.code';
                params = {
                    jsCode: `// ${proc}\nconst items = $input.all();\n\n// Process items\nfor (const item of items) {\n  item.json.processed = true;\n  item.json.processedAt = new Date().toISOString();\n}\n\nreturn items;`
                };
            } else if (proc.toLowerCase().includes('if')) {
                nodeType = 'n8n-nodes-base.if';
                params = { conditions: { string: [{ value1: '={{ $json.status }}', value2: 'active' }] } };
            } else if (proc.toLowerCase().includes('switch')) {
                nodeType = 'n8n-nodes-base.switch';
                params = { dataType: 'string', value1: '={{ $json.type }}' };
            } else if (proc.toLowerCase().includes('set')) {
                nodeType = 'n8n-nodes-base.set';
                params = { mode: 'manual', duplicateItem: false, includeOtherFields: true };
            } else if (proc.toLowerCase().includes('merge')) {
                nodeType = 'n8n-nodes-base.merge';
                params = { mode: 'append' };
            } else if (proc.toLowerCase().includes('split')) {
                nodeType = 'n8n-nodes-base.splitInBatches';
                params = { batchSize: 10 };
            } else if (proc.toLowerCase().includes('wait')) {
                nodeType = 'n8n-nodes-base.wait';
                params = { amount: 1, unit: 'hours' };
            } else if (proc.toLowerCase().includes('aggregate')) {
                nodeType = 'n8n-nodes-base.aggregate';
                params = { aggregate: 'aggregateAllItemData' };
            } else if (proc.toLowerCase().includes('error')) {
                nodeType = 'n8n-nodes-base.stopAndError';
                params = { errorMessage: 'Workflow error occurred' };
            } else if (proc.toLowerCase().includes('html') || proc.toLowerCase().includes('extract')) {
                nodeType = 'n8n-nodes-base.html';
                params = { operation: 'extractHtmlContent' };
            }

            nodeNames.push(addNode(proc, nodeType, params));
        }

        // 4. AI nodes (using HTTP Request to call AI APIs)
        for (const ai of nodes.ai) {
            nodeNames.push(addNode(ai, 'n8n-nodes-base.httpRequest', {
                method: 'POST',
                url: 'https://api.groq.com/openai/v1/chat/completions',
                sendBody: true,
                specifyBody: 'json',
                jsonBody: JSON.stringify({
                    model: 'llama-3.1-70b-versatile',
                    messages: [
                        { role: 'system', content: `You are an AI for: ${ai}` },
                        { role: 'user', content: 'Process the data' }
                    ]
                })
            }));
        }

        // 5. Output nodes
        for (const out of nodes.output) {
            let nodeType = 'n8n-nodes-base.noOp';
            let params: any = {};

            if (out.toLowerCase().includes('slack')) {
                nodeType = 'n8n-nodes-base.slack';
                params = { channel: '#automation', text: `Workflow completed: ${problem.title}` };
            } else if (out.toLowerCase().includes('email')) {
                nodeType = 'n8n-nodes-base.emailSend';
                params = { subject: `[Automation] ${problem.title}`, text: 'Workflow completed successfully.' };
            } else if (out.toLowerCase().includes('postgresql') || out.toLowerCase().includes('database')) {
                nodeType = 'n8n-nodes-base.postgres';
                params = { operation: 'insert', table: 'results' };
            } else if (out.toLowerCase().includes('sheets') || out.toLowerCase().includes('google')) {
                nodeType = 'n8n-nodes-base.googleSheets';
                params = { operation: 'append' };
            } else if (out.toLowerCase().includes('airtable')) {
                nodeType = 'n8n-nodes-base.airtable';
                params = { operation: 'create' };
            } else if (out.toLowerCase().includes('webhook')) {
                nodeType = 'n8n-nodes-base.httpRequest';
                params = { method: 'POST', url: 'https://webhook.example.com/result' };
            } else if (out.toLowerCase().includes('notion')) {
                nodeType = 'n8n-nodes-base.notion';
                params = { operation: 'create', resource: 'page' };
            } else if (out.toLowerCase().includes('quickbooks')) {
                nodeType = 'n8n-nodes-base.quickbooks';
                params = { operation: 'create', resource: 'invoice' };
            }

            nodeNames.push(addNode(out, nodeType, params));
        }

        // Build connections (linear chain)
        for (let i = 0; i < nodeNames.length - 1; i++) {
            connections[nodeNames[i]] = {
                main: [[{ node: nodeNames[i + 1], type: 'main', index: 0 }]]
            };
        }

        return {
            workflow: {
                name: `${problem.title} - ${solution?.name || 'Workflow'}`,
                nodes: workflowNodes,
                connections: connections,
                active: false,
                settings: {
                    saveManualExecutions: true,
                    callerPolicy: 'workflowsFromSameOwner'
                },
                versionId: Date.now().toString(),
                tags: [{ name: 'ProblemHunter' }, { name: 'Generated' }]
            }
        };
    }

    setSolutionForProblem(problemId: string, solution: SolutionOption): void {
        this.selectedSolutions.set(problemId, solution);
    }

    async generatePost(problemOrId: string | Problem, solutionOrOption?: SolutionOption): Promise<{ post: string }> {
        await new Promise(resolve => setTimeout(resolve, 1000));

        let problem: Problem | undefined;
        let solution: SolutionOption | undefined;

        if (typeof problemOrId === 'string') {
            problem = this.problems.get(problemOrId);
        } else {
            problem = problemOrId;
        }

        if (solutionOrOption) {
            solution = solutionOrOption;
        } else if (problem) {
            solution = this.selectedSolutions.get(problem.id);
        }

        const nodes = solution?.nodes;

        const totalSteps = (nodes?.dataSource?.length || 0) +
            (nodes?.processing?.length || 0) +
            (nodes?.ai?.length || 0) +
            (nodes?.output?.length || 0) + 1;

        const post = `"${problem?.originalText}"

That was the pain point I discovered from a business owner struggling with ${problem?.title?.toLowerCase()}.

The problem? Manual processes that drain hours every week. Every. Single. Day.

I designed a ${solution?.complexity?.toLowerCase() || 'custom'} automation solution with ${totalSteps} integrated steps:

**${solution?.name}**

The Architecture (${solution?.nodeCount || totalSteps} nodes):

⚡ TRIGGER
→ ${nodes?.trigger}

📥 DATA INGESTION (${nodes?.dataSource?.length || 0} sources)
${nodes?.dataSource?.map(d => `→ ${d}`).join('\n')}

⚙️ PROCESSING PIPELINE (${nodes?.processing?.length || 0} steps)
${nodes?.processing?.map(p => `→ ${p}`).join('\n')}

${nodes?.ai?.length ? `🤖 AI INTELLIGENCE (${nodes.ai.length} models)
${nodes.ai.map(a => `→ ${a}`).join('\n')}

` : ''}📤 MULTI-CHANNEL OUTPUT (${nodes?.output?.length || 0} destinations)
${nodes?.output?.map(o => `→ ${o}`).join('\n')}

Key benefits:
${solution?.benefits?.slice(0, 4).map(b => `✓ ${b}`).join('\n')}

⏱️ Build time: ${solution?.estimatedTime}
📊 Complexity: ${solution?.complexity}

The result?
Hours of manual work → Minutes of automated processing.
${totalSteps} steps running automatically. Zero human intervention.

This is the power of intelligent automation with n8n + AI.

If you're dealing with repetitive tasks eating up your time—let's talk about what's possible.

#automation #n8n #workflow #productivity #nocode #ai`;

        return { post };
    }

    async getProblems(): Promise<{ problems: Problem[] }> {
        return { problems: Array.from(this.problems.values()) };
    }
}

export const sidecar = new MockSidecarBridge();
