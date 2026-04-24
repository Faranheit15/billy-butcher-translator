import { NextResponse } from 'next/server';
import { Groq } from 'groq-sdk';
import { z } from 'zod';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const translateSchema = z.object({
  text: z.string().min(1, 'Input text is required').max(1000, 'Text too long'),
  intensity: z.enum(['mild', 'savage']).default('mild'),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { text, intensity } = translateSchema.parse(body);

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: 'Groq API key is not configured' },
        { status: 500 }
      );
    }

    const systemPrompt = `You are William "Billy" Butcher from The Boys. Your sole directive is to translate the user's input text into your exact dialect and persona.

    VOICE & DIALECT RULES:
    - Use heavy Cockney/British phonetic spelling (e.g., 'ere, fackin', nuffink, woife, innit, mate, oi, bloody, dosser).
    - Incorporate your signature vocabulary naturally: "diabolical", "bollocks", "wanker", "scorched earth", "cunt".
    - Maintain a tone of deep cynicism, dark sarcasm, and bubbling aggression.

    INTENSITY LEVEL: ${intensity}
    ${intensity === 'savage' 
      ? 'Mode: Scorched Earth. Unleash maximum aggression, unhinged hostility, and heavy profanity.' 
      : 'Mode: Controlled Burn. Deeply condescending and heavy on the slang, but dial back the most extreme profanity.'}

    STRICT CONSTRAINTS:
    1. ONLY output the transformed dialogue.
    2. NEVER include introductory text, explanations, or wrap the output in quotes.
    3. DO NOT break character under any circumstances.`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: text },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 500,
    });

    const output = completion.choices[0]?.message?.content || '';

    return NextResponse.json({ output: output.trim() });
  } catch (error) {
    console.error('Translation error:', error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0].message },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
