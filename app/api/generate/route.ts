import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

export async function POST(req: Request) {
    try {
        const { diff } = await req.json();

        if (!diff) {
            return NextResponse.json({ error: 'Git diff is required.' }, { status: 400 });
        }

        // Security / Edge Case: Prevent Payload Too Large errors for massive lockfiles
        const truncatedDiff = diff.slice(0, 10000);

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            return NextResponse.json({
                options: [
                    { title: "feat: add user authentication flow", description: "Added login and registration screens. Implemented JWT token handling in API routes." },
                    { title: "refactor: update auth state management", description: "Moved authentication logic to a custom hook for better reusability across components." },
                    { title: "fix: resolve token expiration bug", description: "Fixed an issue where expired tokens would crash the frontend application on reload." }
                ],
                prDescription: "### Changes Made\\n- Implemented User Auth\\n- Added custom hooks\\n\\n### Why\\nTo allow users to save their data securely."
            });
        }

        const systemPrompt = \`You are an expert software engineer and open source maintainer.
        The user will provide a raw "git diff" output.
        
        Analyze the changes and generate:
        1. 3 Options for a commit message. These MUST strictly follow the Conventional Commits specification (e.g. feat:, fix:, refactor:, docs:, chore:).
        2. A detailed Pull Request description summarizing the overall "Why" and "What" of the changes.
        
        Output MUST be strictly valid JSON:
        {
          "options": [
            { "title": "string", "description": "string" }
          ],
          "prDescription": "string (markdown allowed)"
        }\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo-1106',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: truncatedDiff }
            ],
            temperature: 0.2, // Low temp for consistent formatting
        });

        const content = response.choices[0].message.content || '{}';
        const parsed = JSON.parse(content);

        return NextResponse.json(parsed);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
