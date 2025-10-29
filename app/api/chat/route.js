// import OpenAI from "openai"

// const openai = new OpenAI({
//     apikey: process.env.OPENAI_API_KEY,
// })

// export async function POST(request) {
//     const { prompt } = await request.json();

//     const response = await openai.responses.create({
//         model: "gpt-4o-mini",
//         input: prompt,
//     });

//     return Response.json({ output: response.output_text });
// }







import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request) {
    try {
        const { prompt } = await request.json();

        if (!prompt) {
            return Response.json({ output: "No prompt provided." }, { status: 400 });
        }

        const response = await openai.responses.create({
            model: "gpt-4o-mini",
            input: prompt,
        });

        return Response.json({ output: response.output_text });
    } catch (error) {
        console.error("Server Error:", error);
        return Response.json({ error: "Internal Server Error", details: error.message }, { status: 500 });
    }
}