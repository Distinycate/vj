import { NextResponse } from 'next/server';
import { z } from 'zod';
import { GRAMMAR_GAMES_CATALOG } from '@/lib/grammar/gamesCatalog';
import { buildGrammarGameBundle } from '@/lib/grammar/gameBundleServer';
import type { GrammarCurriculumId, GrammarGameType } from '@/lib/grammar/types';

const validGameIds = new Set<string>(GRAMMAR_GAMES_CATALOG.map((g) => g.id));

const querySchema = z.object({
  gameType: z.string().refine((v) => validGameIds.has(v), 'Invalid gameType'),
  curriculum: z.enum(['foundation', 'advanced', 'all']).optional(),
  moduleId: z.string().trim().max(40).optional(),
  limit: z.coerce.number().int().min(1).max(30).optional().default(10),
  seed: z.coerce.number().int().min(0).max(2147483647).optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = querySchema.safeParse({
    gameType: searchParams.get('gameType') ?? '',
    curriculum: searchParams.get('curriculum') ?? undefined,
    moduleId: searchParams.get('moduleId') ?? undefined,
    limit: searchParams.get('limit') ?? undefined,
    seed: searchParams.get('seed') ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid game query parameters' }, { status: 400 });
  }

  const curriculum: GrammarCurriculumId | undefined =
    parsed.data.curriculum && parsed.data.curriculum !== 'all'
      ? parsed.data.curriculum
      : undefined;
  const moduleId =
    parsed.data.moduleId && parsed.data.moduleId !== 'all' ? parsed.data.moduleId : undefined;

  const bundle = buildGrammarGameBundle(parsed.data.gameType as GrammarGameType, {
    curriculum,
    moduleId,
    limit: parsed.data.limit,
    seed: parsed.data.seed,
  });

  return NextResponse.json({ success: true, bundle });
}
