import { NextResponse } from 'next/server';
import { sessionRepository } from '@/infrastructure/repository/sessionRepositorySingleton';

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const { role, content } = await req.json();

  const session = await sessionRepository.getById(id);

  if (!session) {
    return NextResponse.json(
      { error: 'Session not found' },
      { status: 404 }
    );
  }

  session.messages.push({
    id: crypto.randomUUID(),
    role,
    content,
    createdAt: new Date(),
  });

  await sessionRepository.save(session);

  return NextResponse.json(session);
}