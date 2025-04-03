import OpenAI from "openai";

export async function POST(req) {

    try {
        const { bugText } = await req.json();

        // Error validation for bug text
        if (!bugText) {

            // Client side error
            return new Response(JSON.stringify({ error: "Bug description is required" }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }

        // get API Key
        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

        // Generate LLM Response from API
        const response = await openai.chat.completions.create({

            messages: [
                { role: "system", content: "Analyze this DBMS bug, explain the potential causes, and suggest solutions. Do a brief summary at the top then the rest below. Use \\n as line breaks especially after the initial summary" },
                { role: "user", content: bugText },
            ],
            model: "o3-mini-2025-01-31",
        });

        return new Response(JSON.stringify({ analysis: response.choices[0]?.message?.content || "No analysis available" }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });

        // catch any errors
    } catch (error) {

        // Service side error
        return new Response(JSON.stringify({ error: "Error in analysis" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
