import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import * as cheerio from 'cheerio';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

async function fetchArticleContent(url: string) {
    try {
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });
        
        if (!response.ok) {
            if (response.status === 403) throw new Error("Paywall/Blocked (403)");
            throw new Error(\`HTTP \${response.status}\`);
        }
        
        const html = await response.text();
        const $ = cheerio.load(html);
        
        // Basic scraping: grab paragraphs
        let content = '';
        $('p').each((i, el) => {
            content += $(el).text() + '\\n\\n';
        });
        
        // Truncate to avoid massive token counts per article
        return content.slice(0, 3000) + (content.length > 3000 ? '...' : '');
    } catch (e: any) {
        return \`[ERROR FETCHING: \${e.message}]\`;
    }
}

export async function POST(req: Request) {
    try {
        const { urls, tone } = await req.json();

        if (!urls || !Array.isArray(urls) || urls.length === 0) {
            return NextResponse.json({ error: 'Please provide at least one URL.' }, { status: 400 });
        }

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            return NextResponse.json({
                html: "<h2>The Weekly Digest</h2><p>Here is your mock newsletter based on the provided links. The tone is set to <strong>" + tone + "</strong>.</p><ul><li>First point of interest.</li><li>Second insight.</li></ul><p>Thanks for reading!</p>",
                warnings: ["Mock mode: URLs were not actually scraped."]
            });
        }

        // Scrape all URLs
        const warnings: string[] = [];
        const scrapedContents = await Promise.all(
            urls.map(async (url, index) => {
                const text = await fetchArticleContent(url);
                if (text.startsWith('[ERROR FETCHING')) {
                    warnings.push(\`Could not read Article \${index + 1} (\${url}) due to anti-bot protections or paywall. Please paste its text manually if needed.\`);
                    return \`Article \${index + 1} (\${url}): Failed to load.\`;
                }
                return \`Article \${index + 1} (\${url}):\\n\${text}\`;
            })
        );

        const allText = scrapedContents.join('\\n\\n---\\n\\n');

        const systemPrompt = \`You are an expert newsletter curator. 
        Your job is to read multiple articles and synthesize them into a single, cohesive weekly digest newsletter.
        
        TONE: \${tone}
        
        REQUIREMENTS:
        1. Write a catchy, engaging introduction.
        2. Summarize the key insights from the provided articles in bullet points or short paragraphs.
        3. Include a brief concluding thought.
        4. Output the result in HTML format suitable for a WYSIWYG editor (use <h1>, <h2>, <p>, <ul>, <li>, <strong>, <em>).
        5. DO NOT wrap the output in markdown \`\`\`html blocks, just return raw HTML.\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo-1106',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: allText }
            ],
            temperature: 0.7,
        });

        let html = response.choices[0].message.content || '';
        
        // Strip markdown if AI hallucinates it
        if (html.startsWith('\`\`\`')) {
             html = html.replace(/\`\`\`[a-z]*\\n/g, '').replace(/\\n\`\`\`/g, '');
        }

        return NextResponse.json({ html, warnings });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
