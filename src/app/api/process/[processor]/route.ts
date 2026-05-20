import { NextResponse } from 'next/server';
import { processors, ProcessorError } from '@/server/processors';
import { rateLimit, clientKey } from '@/server/rate-limit';

export const runtime = 'nodejs';
export const maxDuration = 60;

const MAX_TOTAL_BYTES = 100 * 1024 * 1024; // 100 MB across all uploaded files

export async function POST(req: Request, ctx: { params: Promise<{ processor: string }> }) {
  const { processor } = await ctx.params;

  // Rate limit: 60 req / minute per IP.
  const limit = rateLimit(`process:${clientKey(req)}`, { tokens: 60, windowMs: 60_000 });
  if (!limit.ok) {
    return NextResponse.json(
      { error: 'Too many requests. Please slow down.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter ?? 30) } }
    );
  }

  const handler = processors[processor];
  if (!handler) {
    return NextResponse.json({ error: 'Unknown processor.' }, { status: 404 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form data.' }, { status: 400 });
  }

  const files = form.getAll('files').filter((v): v is File => v instanceof File);
  if (files.length === 0) {
    return NextResponse.json({ error: 'No files received.' }, { status: 400 });
  }

  const total = files.reduce((s, f) => s + f.size, 0);
  if (total > MAX_TOTAL_BYTES) {
    return NextResponse.json(
      { error: `Combined upload size exceeds ${Math.round(MAX_TOTAL_BYTES / 1024 / 1024)} MB.` },
      { status: 413 }
    );
  }

  let options: Record<string, any> = {};
  const opt = form.get('options');
  if (typeof opt === 'string' && opt.trim()) {
    try { options = JSON.parse(opt); } catch {
      return NextResponse.json({ error: 'Invalid options JSON.' }, { status: 400 });
    }
  }

  try {
    const results = await handler({ files, options });
    return NextResponse.json({ results }, { status: 200 });
  } catch (e: any) {
    const status = e instanceof ProcessorError ? e.status : 500;
    const message = e?.message ?? 'Processing failed.';
    if (status >= 500) console.error(`[processor:${processor}]`, e);
    return NextResponse.json({ error: message }, { status });
  }
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed.' }, { status: 405 });
}
