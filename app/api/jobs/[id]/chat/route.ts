import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

const JOB_CACHE = new Map<
  string,
  { job: any; expires: number }
>();

const CACHE_TTL_MS = 5 * 60 * 1000;

async function getJobFromCacheOrDb(jobId: string) {
  const cached = JOB_CACHE.get(jobId);
  const now = Date.now();

  if (cached && cached.expires > now) {
    return cached.job;
  }

  const { data: job, error } = await supabase
    .from('jobs')
    .select('*, companies(*), company:companies(*)')
    .eq('id', jobId)
    .maybeSingle();

  if (error || !job) {
    return null;
  }

  JOB_CACHE.set(jobId, {
    job,
    expires: now + CACHE_TTL_MS,
  });

  return job;
}

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  if (!GEMINI_API_KEY) {
    return NextResponse.json(
      { error: 'Missing Gemini API key' },
      { status: 500 }
    );
  }

  const { messages } = (await req.json()) as {
    messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  };

  if (!messages || messages.length === 0) {
    return NextResponse.json(
      { error: 'Invalid request: messages array is required' },
      { status: 400 }
    );
  }

  const job = await getJobFromCacheOrDb(params.id);

  if (!job) {
    return NextResponse.json(
      { error: 'Job not found' },
      { status: 404 }
    );
  }

  const MAX_TURNS = 6;
  const trimmedMessages =
    messages.length > MAX_TURNS
      ? messages.slice(-MAX_TURNS)
      : messages;

  const lastUserMsg =
    trimmedMessages[trimmedMessages.length - 1]?.content || '';

  if (!lastUserMsg.trim()) {
    return NextResponse.json(
      { error: 'Invalid request: user message cannot be empty' },
      { status: 400 }
    );
  }

  const jobCompany =
    (job as any).company || (job as any).companies || {};

  const jobContext = `
You are an assistant for a job board. Answer ONLY from the job data below.

Job Title: ${job.title}
Company: ${jobCompany.name ?? 'Unknown Company'}
Location: ${job.location ?? 'Not specified'}
Remote Policy: ${job.remote_policy ?? 'Not specified'}
Salary Range: ${job.salary_min ? '$' + job.salary_min.toLocaleString() : 'Not specified'} - ${job.salary_max ? '$' + job.salary_max.toLocaleString() : 'Not specified'}
Required Skills: ${job.skills?.join(', ') ?? 'Not specified'}

Job Description:
${(job.description as string)?.slice(0, 800) ?? 'No description.'}
`.trim();

  const historyText = trimmedMessages
    .slice(0, -1)
    .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
    .join('\n');

  const finalPrompt = `
${jobContext}

Conversation so far:
${historyText}

User: ${lastUserMsg}

Critical Instructions:
- Answer based ONLY on the job info above.
- If the user asks for info that is not present, say so clearly (e.g., "The salary isn't specified in this posting").
- Keep responses concise and helpful.
- Never make up or infer information not explicitly stated above.
`.trim();

  try {
    const geminiRes = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' +
        GEMINI_API_KEY,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: finalPrompt }],
            },
          ],
        }),
      }
    );

    if (!geminiRes.ok) {
      const err = await geminiRes.text();
      return NextResponse.json(
        { error: err || 'Model request failed' },
        { status: 500 }
      );
    }

    const data = await geminiRes.json();
    const aiText =
      data.candidates?.[0]?.content?.parts?.[0]?.text ??
      "I couldn't generate a response.";

    return NextResponse.json({ reply: aiText });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to communicate with AI service' },
      { status: 500 }
    );
  }
}
