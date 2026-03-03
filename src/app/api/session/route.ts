import { NextResponse } from "next/server";
import { CreateSession } from "@/application/usecases/CreateSession";
import * as Sentry from "@sentry/nextjs";
import { sessionRepository } from "@/infrastructure/repository/sessionRepositorySingleton";
import { v4 as uuid } from "uuid";

export async function POST(req: Request) {
  try {
    const { title } = await req.json();

    const usecase = new CreateSession(sessionRepository, uuid);
    const session = await usecase.execute(title);

    return NextResponse.json(session);
  } catch (error) {
    Sentry.captureException(error);
    return NextResponse.json(
      { error: "Failed to create session" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const sessions = await sessionRepository.getAll();
  return NextResponse.json(sessions);
}