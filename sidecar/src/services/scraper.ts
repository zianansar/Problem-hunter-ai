import puppeteer, { Browser, Page } from 'puppeteer';

export interface ScrapedPost {
    text: string;
    url: string;
    platform: 'reddit' | 'linkedin' | 'twitter';
}

export class ScraperService {
    private browser: Browser | null = null;

    async init(): Promise<void> {
        if (!this.browser) {
            this.browser = await puppeteer.launch({
                headless: true,
                args: ['--no-sandbox', '--disable-setuid-sandbox']
            });
        }
    }

    async close(): Promise<void> {
        if (this.browser) {
            await this.browser.close();
            this.browser = null;
        }
    }

    async scrapeReddit(subreddits: string[] = ['smallbusiness', 'entrepreneur', 'automation']): Promise<ScrapedPost[]> {
        await this.init();
        const posts: ScrapedPost[] = [];

        for (const subreddit of subreddits) {
            try {
                const page = await this.browser!.newPage();
                await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
                await page.goto(`https://old.reddit.com/r/${subreddit}/new/`, { waitUntil: 'networkidle2', timeout: 30000 });

                const scrapedPosts = await page.evaluate(() => {
                    const elements = document.querySelectorAll('.thing.link');
                    const results: { text: string; url: string }[] = [];
                    elements.forEach((el, i) => {
                        if (i < 10) {
                            const title = el.querySelector('a.title')?.textContent || '';
                            const selftext = el.querySelector('.expando .usertext-body')?.textContent || '';
                            const link = el.querySelector('a.title')?.getAttribute('href') || '';
                            results.push({
                                text: `${title}\n${selftext}`.trim(),
                                url: link.startsWith('http') ? link : `https://reddit.com${link}`
                            });
                        }
                    });
                    return results;
                });

                posts.push(...scrapedPosts.map(p => ({ ...p, platform: 'reddit' as const })));
                await page.close();
            } catch (error) {
                console.error(`Error scraping r/${subreddit}:`, error);
            }
        }

        return posts;
    }

    async scrapeLinkedIn(): Promise<ScrapedPost[]> {
        // LinkedIn requires authentication - returning mock data for MVP
        // In production, would need OAuth or session cookie handling
        return [
            {
                text: "Spending 4 hours every week manually copying data from emails to spreadsheets. There has to be a better way!",
                url: "https://linkedin.com/post/example1",
                platform: 'linkedin'
            },
            {
                text: "Our team wastes so much time on repetitive invoice processing. Anyone automated this successfully?",
                url: "https://linkedin.com/post/example2",
                platform: 'linkedin'
            }
        ];
    }

    async scrapeTwitter(): Promise<ScrapedPost[]> {
        // Twitter requires API access - returning mock data for MVP
        return [
            {
                text: "I wish there was a way to automatically track competitor prices and alert me when they change. Manual checking is killing me.",
                url: "https://twitter.com/example/status/1",
                platform: 'twitter'
            },
            {
                text: "Every single day I have to manually update our CRM with data from 5 different sources. So tedious!",
                url: "https://twitter.com/example/status/2",
                platform: 'twitter'
            }
        ];
    }

    async scrape(sources: ('reddit' | 'linkedin' | 'twitter')[]): Promise<ScrapedPost[]> {
        const allPosts: ScrapedPost[] = [];

        for (const source of sources) {
            switch (source) {
                case 'reddit':
                    allPosts.push(...await this.scrapeReddit());
                    break;
                case 'linkedin':
                    allPosts.push(...await this.scrapeLinkedIn());
                    break;
                case 'twitter':
                    allPosts.push(...await this.scrapeTwitter());
                    break;
            }
        }

        return allPosts;
    }
}
