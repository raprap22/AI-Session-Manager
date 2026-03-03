import { NextResponse } from 'next/server';
import { sessionRepository } from '@/infrastructure/repository/sessionRepositorySingleton';

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const session = await sessionRepository.getById(id);

  if (!session) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return NextResponse.json(session);
}